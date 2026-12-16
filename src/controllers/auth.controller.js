// src/controllers/auth.controller.js
import * as service from '../services/auth.service.js';

export async function register(req, res) {
    const user = await service.register(req.body);
    res.status(201).json({ data: user });
}

export async function login(req, res) {
    const hasil = await service.login(req.body);
    res.json({ data: hasil });
}

export function saya(req, res) {
    res.json({ data: req.user });
}

// src/controllers/auth.controller.js
export async function refresh(req, res) {
    res.json({ data: await service.refresh(req.body.refreshToken) });
}

export async function logout(req, res) {
    await service.logout(req.body.refreshToken);
    res.status(204).end();
}