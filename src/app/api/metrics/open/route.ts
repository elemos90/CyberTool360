import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { metricOpenSchema } from '@/lib/validations';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = metricOpenSchema.parse(body);

    const user = await getCurrentUser();

    const metric = await prisma.metric.create({
      data: {
        appId: data.appId,
        userId: user?.id,
        referrer: data.referrer,
        userAgent: data.userAgent || req.headers.get('user-agent') || undefined,
      },
    });

    return NextResponse.json({ metric }, { status: 201 });
  } catch (error: any) {
    console.error('Create metric error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Erro ao registrar métrica' },
      { status: 500 }
    );
  }
}
