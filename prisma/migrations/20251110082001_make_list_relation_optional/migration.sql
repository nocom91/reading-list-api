-- DropForeignKey
ALTER TABLE "public"."Book" DROP CONSTRAINT "Book_listId_fkey";

-- AlterTable
ALTER TABLE "Book" ALTER COLUMN "listId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE SET NULL ON UPDATE CASCADE;
