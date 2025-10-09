import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    const list = await prisma.list.create({
        data: {
            name: 'Test list',
            description: 'Test description'
        }
    });

    console.log(`✅ Created list: ${list.name}`);

    const book1 = await prisma.book.create({
        data: {
            name: 'Test book',
            author: 'John Doe',
            description: 'Test description',
            listId: list.id
        }
    });

    const book2 = await prisma.book.create({
        data: {
            name: 'Test book 2',
            author: 'Foo Bar',
            description: 'Test description 2',
            listId: list.id
        }
    });

    console.log(`✅ Created books: ${book1.name}, ${book2.name}`);

    console.log('🎉 Seed completed!');
}

main().catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});