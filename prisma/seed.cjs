require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL missing in backend/.env");

    const prisma = new PrismaClient({
        adapter: new PrismaPg({ connectionString }),
    });

    // Clean old data (dev)
    await prisma.report.deleteMany();
    await prisma.user.deleteMany();
    await prisma.branch.deleteMany();

    // Branches
    const dubai = await prisma.branch.create({ data: { name: "Dubai" } });
    const sharjah = await prisma.branch.create({ data: { name: "Sharjah" } });

    // Users (demo passwords)
    await prisma.user.createMany({
        data: [
            {
                email: "headoffice@company.com",
                password: "1234",
                role: "HEAD_OFFICE",
            },
            {
                email: "dubai@company.com",
                password: "1234",
                role: "BRANCH_USER",
                branchId: dubai.id,
            },
            {
                email: "sharjah@company.com",
                password: "1234",
                role: "BRANCH_USER",
                branchId: sharjah.id,
            },
        ],
    });

    // Reports
    await prisma.report.createMany({
        data: [
            { title: "Dubai Sales - Jan", amount: 12000, branchId: dubai.id },
            { title: "Dubai Sales - Feb", amount: 9800, branchId: dubai.id },
            { title: "Sharjah Sales - Jan", amount: 7600, branchId: sharjah.id },
            { title: "Sharjah Sales - Feb", amount: 8400, branchId: sharjah.id },
        ],
    });

    console.log("✅ Seed completed");
    await prisma.$disconnect();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});

