require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');
  console.log('Database URL:', process.env.DATABASE_URL ? 'Found' : 'Not found');

  try {
    // Create default roles
    const adminRole = await prisma.role.upsert({
      where: { roleId: 1 },
      update: {},
      create: {
        roleId: 1,
        roleName: 'Admin',
      },
    });

    const managerRole = await prisma.role.upsert({
      where: { roleId: 2 },
      update: {},
      create: {
        roleId: 2,
        roleName: 'Manager',
      },
    });

    const salesRole = await prisma.role.upsert({
      where: { roleId: 3 },
      update: {},
      create: {
        roleId: 3,
        roleName: 'Sales Executive',
      },
    });

    console.log('✅ Roles created');

    // Create default dealer
    const defaultDealer = await prisma.dealer.upsert({
      where: { dealerId: 1 },
      update: {},
      create: {
        dealerId: 1,
        name: 'Timber Solutions Ltd',
        email: 'info@timbersolutions.com',
        contact: BigInt('9876543210'),
        address: '123 Business District',
        city: 'Metropolitan City',
        state: 'State',
        country: 'Country',
        status: 'ACTIVE',
      },
    });

    console.log('✅ Default dealer created');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@timber.com' },
      update: {},
      create: {
        fullName: 'System Administrator',
        email: 'admin@timber.com',
        contact: BigInt('9999999999'),
        password: hashedPassword,
        roleId: 1,
        dealerId: 1,
        gender: 'MALE',
        country: 'India',
        status: 'ACTIVE',
      },
    });

    console.log('✅ Admin user created');

    // Create sample divisions
    const division1 = await prisma.division.upsert({
      where: { divisionId: 1 },
      update: {},
      create: {
        divisionId: 1,
        name: 'North Division',
      },
    });

    const division2 = await prisma.division.upsert({
      where: { divisionId: 2 },
      update: {},
      create: {
        divisionId: 2,
        name: 'South Division',
      },
    });

    console.log('✅ Divisions created');

    // Create sample subdivisions
    await prisma.subdivision.upsert({
      where: { subdivisionId: 1 },
      update: {},
      create: {
        subdivisionId: 1,
        name: 'North-East',
        divisionId: 1,
      },
    });

    await prisma.subdivision.upsert({
      where: { subdivisionId: 2 },
      update: {},
      create: {
        subdivisionId: 2,
        name: 'North-West',
        divisionId: 1,
      },
    });

    console.log('✅ Subdivisions created');

    // Create sample branches
    await prisma.branch.upsert({
      where: { branchId: 1 },
      update: {},
      create: {
        branchId: 1,
        name: 'Main Branch',
      },
    });

    await prisma.branch.upsert({
      where: { branchId: 2 },
      update: {},
      create: {
        branchId: 2,
        name: 'Secondary Branch',
      },
    });

    console.log('✅ Branches created');

    console.log('🎉 Database seeded successfully!');
    console.log('');
    console.log('📧 Admin Login:');
    console.log('   Email: admin@timber.com');
    console.log('   Password: admin123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
