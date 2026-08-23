import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Map fields from request body
    const fullName = body.fullName || body.name;
    const company = body.company;
    const country = body.country || 'Not specified';
    const email = body.email;
    const message = body.message;

    // Optional fields
    const phone = body.phone || null;
    const productId = body.productId || null;
    const productName = body.productName || null;
    const quantity = body.quantity || null;

    // Validation for required schema fields
    if (!fullName || !email || !message || !company) {
      return NextResponse.json(
        {
          error:
            'Missing required fields. Full Name, Email, Company, and Message are required.',
          received: { fullName: !!fullName, email: !!email, company: !!company, message: !!message },
        },
        { status: 400 }
      );
    }

    // Save inquiry to Prisma database matching your model exact types
    const newInquiry = await prisma.inquiry.create({
      data: {
        fullName: String(fullName),
        company: String(company),
        country: String(country),
        email: String(email),
        message: String(message),
        phone: phone ? String(phone) : null,
        productId: productId ? String(productId) : null,
        productName: productName ? String(productName) : null,
        quantity: quantity ? String(quantity) : null,
      },
    });

    return NextResponse.json(newInquiry, { status: 201 });
  } catch (error: any) {
    console.error('Inquiry submission error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(inquiries);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 });
  }
}