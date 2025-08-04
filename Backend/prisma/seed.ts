import { PrismaClient, Status, Gender } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create default role
  const adminRole = await prisma.role.upsert({
    where: { roleId: 1 },
    update: {},
    create: {
      roleName: 'Admin',
    },
  });

  const userRole = await prisma.role.upsert({
    where: { roleId: 2 },
    update: {},
    create: {
      roleName: 'User',
    },
  });

  // Create default dealer
  const defaultDealer = await prisma.dealer.upsert({
    where: { dealerId: 1 },
    update: {},
    create: {
      name: 'Timber Group',
      email: 'contact@timber.com',
      contact: BigInt('9876543210'),
      address: 'Kathmandu, Nepal',
      city: 'Kathmandu',
      country: 'Nepal',
      status: Status.ACTIVE,
    },
  });

  // Create default admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
  
  const adminUser = await prisma.user.upsert({
    where: { userId: 1 },
    update: {},
    create: {
      fullName: process.env.ADMIN_NAME || 'System Administrator',
      email: process.env.ADMIN_EMAIL || 'admin@timber.com',
      contact: BigInt('9876543210'),
      password: hashedPassword,
      roleId: adminRole.roleId,
      dealerId: defaultDealer.dealerId,
      gender: Gender.MALE,
      country: 'Nepal',
      status: Status.ACTIVE,
    },
  });

  // Create default divisions
  const timberDivision = await prisma.division.upsert({
    where: { divisionId: 1 },
    update: {},
    create: {
      name: 'Timber',
    },
  });

  const constructionDivision = await prisma.division.upsert({
    where: { divisionId: 2 },
    update: {},
    create: {
      name: 'Construction',
    },
  });

  // Create default subdivisions
  await prisma.subDivision.upsert({
    where: { subdivisionId: 1 },
    update: {},
    create: {
      name: 'Hardwood',
      divisionId: timberDivision.divisionId,
    },
  });

  await prisma.subDivision.upsert({
    where: { subdivisionId: 2 },
    update: {},
    create: {
      name: 'Softwood',
      divisionId: timberDivision.divisionId,
    },
  });

  await prisma.subDivision.upsert({
    where: { subdivisionId: 3 },
    update: {},
    create: {
      name: 'Residential',
      divisionId: constructionDivision.divisionId,
    },
  });

  // Create default branches
  await prisma.branch.upsert({
    where: { branchId: 1 },
    update: {},
    create: {
      name: 'Main Branch',
    },
  });

  await prisma.branch.upsert({
    where: { branchId: 2 },
    update: {},
    create: {
      name: 'Pokhara Branch',
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log('📧 Admin user:', process.env.ADMIN_EMAIL || 'admin@timber.com');
  console.log('🔑 Admin password:', process.env.ADMIN_PASSWORD || 'admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
