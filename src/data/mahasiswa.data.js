import { prisma } from '../lib/prisma.js';

export function daftar({ where, orderBy, skip, take }) {
  return prisma.mahasiswa.findMany({ where, orderBy, skip, take });
}

export function hitung(where) {
  return prisma.mahasiswa.count({ where });
}

export async function cariById(id) {
    return prisma.mahasiswa.findUnique({ where: { id } });
}

export async function cariByNim(nim) {
    return prisma.mahasiswa.findUnique({ where: { nim } });
}

export async function cariNilai(id) {
    return prisma.mahasiswa.findUnique({ where: { id: id }, include: { nilai: true } });
}

// Menambahkan mahasiswa
export async function simpan(input) {
    return prisma.mahasiswa.create({ data: input })
}

// Memperbarui mahasiswa
export async function perbarui(id, input) {
    return prisma.mahasiswa.update({ where: { id }, data: input});
}

// Menghapus mahasiswa
export async function hapus(id) {
    return prisma.mahasiswa.delete({ where: { id } });
}