import { PrismaClient } from "@prisma/client";
import fetch from "node-fetch";

const prisma = new PrismaClient();

interface Author {
    name: string;
    birth_year?: number;
    death_year?: number;
}

interface GutendexResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Book[];
}

interface Book {
    id: number;
    title: string;
    authors: Author[];
    summaries: string[];
}

interface DbBook {
    name: string;
    author: string;
    description: string | null;
    listId: number;
}

async function fetchBooks(page: number): Promise<Book[]> {
    console.log(`🔍 Fetching from URL: https://gutendex.com/books/?page=${page}`);
    const response = await fetch(`https://gutendex.com/books/?page=${page}`);
    if (!response.ok) {
        console.error(`❌ API request failed: ${response.status} ${response.statusText}`);
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }
    const data = await response.json() as GutendexResponse;
    console.log(`📖 Page ${page} contains ${data.results.length} books`);
    return data.results;
}

async function main() {
    console.log('🌱 Starting seed...');

    // Create default list
    const list = await prisma.list.create({
        data: {
            name: 'Default list',
            description: 'A collection of classic books from Project Gutenberg'
        }
    });

    console.log(`✅ Created list: ${list.name}`);

    // Fetch books from API (10 pages)
    const books: Book[] = [];
    for (let page = 1; page <= 10; page++) {
        console.log(`📚 Fetching books from page ${page}...`);
        const pageBooks = await fetchBooks(page);
        books.push(...pageBooks);
    }

    console.log(`📚 Fetched ${books.length} books total`);

    const booksToCreate: DbBook[] = [];
    // Store books in database
    console.log('📝 Processing books for database insertion...');
    for (const book of books) {
        const author = book.authors[0]?.name || 'Unknown Author';
        const description = book.summaries?.[0] || null;

        console.log(`📖 Processing: "${book.title}" by ${author}`);
        if (!description) {
            console.warn(`⚠️  No description found for book: ${book.title}`);
        }

        booksToCreate.push({
            name: book.title,
            author,
            description,
            listId: list.id
        });
    }

    await prisma.book.createMany({
        data: booksToCreate
    })

    console.log('✅ Added all books to the database');
    console.log('🎉 Seed completed!');
}

main().catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});