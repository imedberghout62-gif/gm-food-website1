import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

// GET: Fetch single product for edit form
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: { images: true, category: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

// PUT: Full update of product details
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const {
      name,
      shortDesc,
      description,
      categoryId,
      packaging,
      moq,
      incoterm,
      shelfLife,
      container20,
      container40,
      origin,
      hsCode,
      certifications,
      imageUrl,
      published,
    } = body;

    // Update Product Record
    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name,
        shortDesc,
        description,
        categoryId,
        packaging,
        moq,
        incoterm,
        shelfLife,
        container20,
        container40,
        origin,
        hsCode,
        certifications,
        published,
      },
    });

    // Update image if a new one was provided
    if (imageUrl) {
      await prisma.productImage.deleteMany({ where: { productId: id } });
      await prisma.productImage.create({
        data: {
          url: imageUrl,
          alt: name,
          productId: id,
        },
      });
    }

    return NextResponse.json(updatedProduct);
  } catch (error: any) {
    console.error('Update product error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update' }, { status: 500 });
  }
}

// DELETE: Remove product
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.productImage.deleteMany({ where: { productId: id } });
    await prisma.product.delete({ where: { id } });

    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}