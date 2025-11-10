/*
  Warnings:

  - You are about to drop the column `listId` on the `Book` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Book" DROP CONSTRAINT "Book_listId_fkey";

-- AlterTable
ALTER TABLE "Book" DROP COLUMN "listId";

-- CreateTable
CREATE TABLE "BookToList" (
    "bookId" INTEGER NOT NULL,
    "listId" INTEGER NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BookToList_pkey" PRIMARY KEY ("bookId","listId")
);

-- AddForeignKey
ALTER TABLE "BookToList" ADD CONSTRAINT "BookToList_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookToList" ADD CONSTRAINT "BookToList_listId_fkey" FOREIGN KEY ("listId") REFERENCES "List"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
