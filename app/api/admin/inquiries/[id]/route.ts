import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { status, internalNote } = body;

    const updated = await db.inquiry.update({
      where: { id: params.id },
      data: {
        ...(status ? { status } : {}),
        ...(internalNote !== undefined ? { internalNote } : {}),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: { code: 'SERVER_ERROR', message: 'Update failed' } }, { status: 500 });
  }
}