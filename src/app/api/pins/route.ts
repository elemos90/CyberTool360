import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const user = await requireAuth();

    const pins = await prisma.pin.findMany({
      where: { userId: user.id },
      include: {
        app: {
          include: {
            category: true,
          },
        },
      },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({ pins });
  } catch (error: any) {
    console.error('Get pins error:', error);

    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao buscar favoritos' },
      { status: 500 }
    );
  }
}
