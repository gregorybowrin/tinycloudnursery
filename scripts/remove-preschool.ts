import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🗑️  Removing preschool service...');

  // Delete the preschool service
  const deleted = await prisma.service.deleteMany({
    where: {
      OR: [
        { title: { contains: 'Preschool' } },
        { ageRange: '2-3 years' },
      ],
    },
  });

  console.log(`✅ Deleted ${deleted.count} preschool service(s)`);
}

main()
  .catch((e) => {
    console.error('❌ Failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
