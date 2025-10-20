import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser, requireRole } from '@/lib/auth';
import { createAppSchema } from '@/lib/validations';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const categorySlug = searchParams.get('category');
    const pinned = searchParams.get('pinned') === '1';

    const user = await getCurrentUser();

    const where: any = {
      active: true,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categorySlug) {
      const category = await prisma.category.findUnique({
        where: { slug: categorySlug },
      });
      if (category) {
        where.categoryId = category.id;
      }
    }

    let apps = await prisma.app.findMany({
      where,
      include: {
        category: true,
        pins: user ? { where: { userId: user.id } } : false,
        _count: {
          select: { metrics: true },
        },
      },
      orderBy: { order: 'asc' },
    });

    if (pinned && user) {
      apps = apps.filter((app) => app.pins && app.pins.length > 0);
    }

    const appsWithPinned = apps.map((app) => ({
      ...app,
      isPinned: app.pins && app.pins.length > 0,
      pins: undefined,
    }));

    return NextResponse.json({ apps: appsWithPinned });
  } catch (error) {
    console.error('Get apps error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar apps' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireRole(['ADMIN', 'MANAGER']);

    const body = await req.json();
    const data = createAppSchema.parse(body);

    const app = await prisma.app.create({
      data,
      include: {
        category: true,
      },
    });

    return NextResponse.json({ app }, { status: 201 });
  } catch (error: any) {
    console.error('Create app error:', error);

    if (error.message === 'Unauthorized' || error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 403 }
      );
    }

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      );
    }

    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Slug já existe' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao criar app' },
      { status: 500 }
    );
  }
}
