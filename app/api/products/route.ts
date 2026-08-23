import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// GET: Fetch published products for the frontend
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: { published: true },
      include: {
        category: true,
        images: true,
      },
      orderBy: { sortOrder: 'asc' },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST: Add a new product from Admin
export async function POST(req: Request) {
  try {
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
      certifications, // Expecting array e.g. ["HACCP", "Halal"]
      imageUrl,
      published,
      metaTitle,
      metaDesc,
    } = body;

    if (!name || !shortDesc || !description || !categoryId) {
      return NextResponse.json(
        { error: 'Name, short description, detailed description, and Category are required.' },
        { status: 400 }
      );
    }

    // Generate unique slug (e.g. "Dates Deglet Nour" -> "dates-deglet-nour-169823")
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const newProduct = await prisma.product.create({
      data: {
        slug,
        name,
        shortDesc,
        description,
        categoryId,
        packaging: packaging || null,
        moq: moq || null,
        incoterm: incoterm || "FOB Algiers",
        shelfLife: shelfLife || null,
        container20: container20 || null,
        container40: container40 || null,
        origin: origin || "Algeria",
        hsCode: hsCode || null,
        certifications: Array.isArray(certifications) ? certifications : [],
        published: Boolean(published),
        metaTitle: metaTitle || name,
        metaDesc: metaDesc || shortDesc,
        images: imageUrl
          ? {
              create: [
                {
                  url: imageUrl,
                  alt: name,
                  isPrimary: true,
                },
              ],
            }
          : undefined,
      },
      include: {
        category: true,
        images: true,
      },
    });

    revalidatePath('/');
    revalidatePath('/products');

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}