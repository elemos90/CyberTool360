import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await requireRole(['ADMIN']);

    const { searchParams } = new URL(req.url);
    const period = parseInt(searchParams.get('period') || '7');

    if (![7, 30].includes(period)) {
      return NextResponse.json(
        { error: 'Período deve ser 7 ou 30 dias' },
        { status: 400 }
      );
    }

    const since = new Date();
    since.setDate(since.getDate() - period);

    // Top apps
    const topApps = await prisma.metric.groupBy({
      by: ['appId'],
      where: {
        openedAt: { gte: since },
      },
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
      take: 10,
    });

    const appsWithDetails = await Promise.all(
      topApps.map(async (item) => {
        const app = await prisma.app.findUnique({
          where: { id: item.appId },
          select: { name: true, slug: true, icon: true },
        });
        return {
          app,
          count: item._count.id,
        };
      })
    );

    // Total opens
    const totalOpens = await prisma.metric.count({
      where: {
        openedAt: { gte: since },
      },
    });

    // Unique users
    const uniqueUsers = await prisma.metric.findMany({
      where: {
        openedAt: { gte: since },
        userId: { not: null },
      },
      distinct: ['userId'],
      select: { userId: true },
    });

    return NextResponse.json({
      period,
      totalOpens,
      uniqueUsers: uniqueUsers.length,
      topApps: appsWithDetails,
    });
  } catch (error: any) {
    console.error('Get metrics summary error:', error);

    if (error.message === 'Unauthorized' || error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao buscar métricas' },
      { status: 500 }
    );
  }
}
