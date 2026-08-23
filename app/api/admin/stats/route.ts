import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [newInquiries7d, totalInquiries, publishedProducts, draftProducts] = await Promise.all([
      db.inquiry.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
      db.inquiry.count(),
      db.product.count({ where: { published: true } }),
      db.product.count({ where: { published: false } }),
    ]);

    return NextResponse.json({
      newInquiries7d,
      totalInquiries,
      publishedProducts,
      draftProducts,
    });
  } catch (error) {
    return NextResponse.json({ error: { code: 'SERVER_ERROR', message: 'Stats failed' } }, { status: 500 });
  }
}