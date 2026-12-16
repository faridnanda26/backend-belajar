-- DropForeignKey
ALTER TABLE `pendaftaran` DROP FOREIGN KEY `pendaftaran_mahasiswaId_fkey`;

-- AddForeignKey
ALTER TABLE `pendaftaran` ADD CONSTRAINT `pendaftaran_mahasiswaId_fkey` FOREIGN KEY (`mahasiswaId`) REFERENCES `mahasiswa`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
