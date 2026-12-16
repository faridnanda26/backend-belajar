import { prisma } from '../lib/prisma.js';

export function semua() {
    return prisma.pendaftaran.findMany({ 
        select: {
            tanggalDaftar: true,
            mahasiswa: {select: { nim: true, nama: true }},
            kelas: {select: { nama: true }},
        },
    });
}