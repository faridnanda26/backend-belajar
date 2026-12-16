import * as service from '../services/mataKuliah.service.js';

export async function daftar(req, res) {
    const hasil = await service.daftarMataKuliah(req.query);
    res.json({ data: hasil, meta: { total: hasil.length } });
}

export async function detail(req, res) {
    const m = await service.detailMataKuliah(req.params.id);
    res.json({ data: m });
}