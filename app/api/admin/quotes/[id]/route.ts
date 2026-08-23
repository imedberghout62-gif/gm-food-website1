import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Adjust 'quote' if your Prisma model has a slightly different name (e.g. quoteRequest)
    await prisma.inquiry.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Quote deleted successfully' });
  } catch (error: any) {
    console.error('Delete quote error:', error);
    return NextResponse.json(
      { error: 'Failed to delete quote' },
      { status: 500 }
    );
  }
}