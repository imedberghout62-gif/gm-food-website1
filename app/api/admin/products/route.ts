import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { productSchema } from '@/lib/validations';

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function buildUniqueSlug(base: string) {
  let slug = base;
  let counter = 2;

  while (await db.product.findUnique({ where: { slug } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }

  return slug;
}

export async function GET() {
  try {
    const products = await db.product.findMany({
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: 'Failed to fetch products' } },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const categoryName = String(body.categoryName || '').trim();
    if (!categoryName) {
      return NextResponse.json(
        { error: { code: 'VALIDATION_ERROR', message: 'Category is required', fields: { categoryName: ['Category is required'] } } },
        { status: 400 }
      );
    }

    const categorySlug = slugify(categoryName);
    const category = await db.category.upsert({
      where: { slug: categorySlug },
      update: { name: categoryName },
      create: { slug: categorySlug, name: categoryName },
    });

    const parsed = productSchema.safeParse({
      name: body.name,
      slug: body.slug || slugify(String(body.name || '')),
      shortDesc: body.shortDesc,
      description: body.description,
      categoryId: category.id,
      packaging: body.packaging,
      moq: body.moq,
      incoterm: body.incoterm || 'FOB Algiers',
      shelfLife: body.shelfLife,
      container20: body.container20,
      container40: body.container40,
      origin: body.origin || 'Algeria',
      hsCode: body.hsCode,
      certifications: Array.isArray(body.certifications) ? body.certifications : [],
      published: Boolean(body.published),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid product input',
            fields: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const slug = await buildUniqueSlug(slugify(data.slug));

    const product = await db.product.create({
      data: {
        ...data,
        slug,
        categoryId: category.id,
        images: body.image
          ? {
              create: [
                {
                  url: String(body.image),
                  alt: `${data.name} image`,
                  sortOrder: 0,
                  isPrimary: true,
                },
              ],
            }
          : undefined,
      },
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
      },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: 'Failed to create product' } },
      { status: 500 }
    );
  }
}
