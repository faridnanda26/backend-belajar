/*
  Warnings:

  - You are about to drop the `nilai` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `nilai` DROP FOREIGN KEY `nilai_mahasiswaId_fkey`;

-- DropTable
DROP TABLE `nilai`;
