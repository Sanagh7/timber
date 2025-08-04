"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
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
            status: client_1.Status.ACTIVE,
        },
    });
    // Create default admin user
    const hashedPassword = await bcryptjs_1.default.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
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
            gender: client_1.Gender.MALE,
            country: 'Nepal',
            status: client_1.Status.ACTIVE,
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
//# sourceMappingURL=seed.js.map