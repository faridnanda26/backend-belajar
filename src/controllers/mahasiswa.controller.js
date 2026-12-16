import * as service from '../services/mahasiswa.service.js';

export async function daftar(req, res) {
    res.json(await service.daftarMahasiswa(req.query));
}

export async function detail(req, res) {
    const m = await service.detailMahasiswa(req.params.id);
    res.json({ data: m });
}

export async function daftarNilai(req, res) {
    const hasil = await service.detailMahasiswaDenganNilai(req.params.id);

    res.json({ data: hasil });
}

export async function buat(req, res) {
    const baru = await service.buatMahasiswa(req.body);
    res.status(201).json({ data: baru });
}

export async function update(req, res) {
    const mhsUpdate = await service.updateMahasiswa(req.params.id, req.body);
    res.json({data: mhsUpdate});
}

export async function deleteMhs(req, res) {
    await service.deleteMahasiswa(req.params.id);
    res.status(204).end();
}