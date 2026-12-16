
const mataKuliah = [
    { id: 1, kode: 'MK01', nama: 'Aljabar Linier', sks: 3},
    { id: 2, kode: 'MK02', nama: 'PCD', sks: 4},
    { id: 3, kode: 'MK03', nama: 'PWL', sks: 2}
];

// Mengambil seluruh data mataKuliah
export function semua() {
    return mataKuliah;
}

// Mencari mataKuliah berdasarkan ID
export function cariById(id) {
    return mataKuliah.find(m => m.id === id);
}