// src/services/auth.service.js
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as data from '../data/user.data.js';
import { AppError } from '../utils/AppError.js';

export async function register({ email, password }) {
    if (await data.cariByEmail(email)) {
        throw new AppError(409, 'Email sudah terdaftar', 'EMAIL_DUPLIKAT');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    return data.simpan({ email, passwordHash });
}

function terbitkanToken(user) {
    const accessToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' },
    );
    const refreshToken = jwt.sign(
        { id: user.id },                                   // cukup id: tugasnya hanya menerbitkan token baru
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: '7d' },
    );
    return { accessToken, refreshToken };
}

export async function login({ email, password }) {
    const user = await data.cariByEmail(email);
    const cocok = user && (await bcrypt.compare(password, user.passwordHash));

    if (!cocok) {
        throw new AppError(401, 'Email atau password salah', 'LOGIN_GAGAL');
    }

    const { accessToken, refreshToken } = terbitkanToken(user);
    await data.simpanRefresh(refreshToken, user.id);       // dicatat agar bisa dicabut
    return { accessToken, refreshToken };
}

export async function refresh(refreshToken) {
    // 1. Masih tercatat di database? (belum dicabut lewat logout)
    const tersimpan = await data.cariRefresh(refreshToken);
    if (!tersimpan) {
        throw new AppError(401, 'Refresh token tidak dikenali', 'REFRESH_TIDAK_VALID');
    }

    // 2. Signature asli dan belum expired?
    let payload;
    try {
        payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch {
        throw new AppError(401, 'Refresh token tidak valid atau expired', 'REFRESH_TIDAK_VALID');
    }

    // 3. Ambil role TERBARU dari database, lalu terbitkan access token baru
    const user = await data.cariById(payload.id);
    return {
        accessToken: jwt.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' }),
    };
}

export async function logout(refreshToken) {
    await data.hapusRefresh(refreshToken);
}