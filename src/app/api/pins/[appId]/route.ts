import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ appId: string }> }
) {
  try {
    const user = await requireAuth();
    const { appId } = await params;

    // Check if app exists
    const app = await prisma.app.findUnique({
      where: { id: appId },
    });

    if (!app) {
      return NextResponse.json(
        { error: 'App não encontrado' },
        { status: 404 }
      );
    }

    // Get max order for user's pins
    const maxOrder = await prisma.pin.aggregate({
      where: { userId: user.id },
      _max: { order: true },
    });

    const pin = await prisma.pin.upsert({
      where: {
        userId_appId: {
          userId: user.id,
          appId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        appId,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    });

    return NextResponse.json({ pin }, { status: 201 });
  } catch (error: any) {
    console.error('Create pin error:', error);

    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao adicionar favorito' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ appId: string }> }
) {
  try {
    const user = await requireAuth();
    const { appId } = await params;

    await prisma.pin.delete({
      where: {
        userId_appId: {
          userId: user.id,
          appId,
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Delete pin error:', error);

    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 401 }
      );
    }

    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Favorito não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao remover favorito' },
      { status: 500 }
    );
  }
}
