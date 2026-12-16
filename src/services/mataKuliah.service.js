import * as data from '../data/mataKuliah.data.js';
import { AppError } from '../utils/AppError.js';

export async function daftarMataKuliah({ semester }) {
    const semua = data.semua();
    return semester
        ? semua.filter(m => m.semester === Number(semester))
        : semua;
}

export async function detailMataKuliah(id) {
    const m = data.cariById(Number(id));
    if (!m) {
        throw new AppError(404, 'MataKuliah tidak ditemukan', 'NOT_FOUND');
    }
    return m;
}