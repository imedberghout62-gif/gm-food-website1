import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const inquiries = await db.inquiry.findMany({
      where: status && status !== 'ALL' ? { status: status as any } : {},
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(inquiries);
  } catch (error) {
    return NextResponse.json({ error: { code: 'SERVER_ERROR', message: 'Failed' } }, { status: 500 });
  }
}