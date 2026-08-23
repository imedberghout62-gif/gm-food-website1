import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Categories
  const datesCat = await prisma.category.upsert({
    where: { slug: 'dates' },
    update: {},
    create: { name: 'Dates', slug: 'dates', sortOrder: 1 },
  });

  const oilsCat = await prisma.category.upsert({
    where: { slug: 'oils' },
    update: {},
    create: { name: 'Oils', slug: 'oils', sortOrder: 2 },
  });

  const staplesCat = await prisma.category.upsert({
    where: { slug: 'staples' },
    update: {},
    create: { name: 'Staples', slug: 'staples', sortOrder: 3 },
  });

  // Products with TODO notes
  await prisma.product.upsert({
    where: { slug: 'deglet-nour-dates' },
    update: {},
    create: {
      name: 'Deglet Nour Dates',
      slug: 'deglet-nour-dates',
      shortDesc: 'Premium Algerian Deglet Nour dates, branched and standard.',
      description: 'Authentic Deglet Nour dates sourced from Biskra, Algeria. TODO: confirm full spec with supplier.',
      categoryId: datesCat.id,
      packaging: '1kg, 2kg, 5kg cartons',
      moq: '1x 20ft Container (10 Tons) - TODO: confirm with supplier',
      incoterm: 'FOB Algiers',
      shelfLife: '12 Months - TODO: confirm with supplier',
      container20: '10 Metric Tons',
      container40: '22 Metric Tons',
      certifications: ['HACCP', 'Halal', 'EUR.1 eligible'],
      published: true,
      images: {
        create: [{ url: '/dates.jpg', alt: 'Deglet Nour Dates', isPrimary: true }],
      },
    },
  });

  // Admin User
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'gmfood2026', 12);
  await prisma.adminUser.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@gmfoodexport.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@gmfoodexport.com',
      name: 'EURL GM FOOD Admin',
      passwordHash: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());