import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Delete inquiry from database
    await prisma.inquiry.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Inquiry deleted successfully' });
  } catch (error: any) {
    console.error('Delete inquiry error:', error);
    return NextResponse.json(
      { error: 'Failed to delete inquiry' },
      { status: 500 }
    );
  }
}