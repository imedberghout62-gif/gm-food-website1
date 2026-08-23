import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const inquiries = await db.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const headers = ['ID,Date,Company,Full Name,Country,Email,Product,Quantity,Status\n'];
    const rows = inquiries.map((i: any) =>
      `"${i.id}","${i.createdAt.toISOString()}","${i.company}","${i.fullName}","${i.country}","${i.email}","${i.productName || ''}","${i.quantity || ''}","${i.status}"`
    );

    const csvContent = headers.concat(rows).join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="inquiries-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: { code: 'SERVER_ERROR', message: 'Export failed' } }, { status: 500 });
  }
}