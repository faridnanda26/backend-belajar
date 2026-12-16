// src/middleware/logger.js
export function logger(req, res, next) {
    const mulai = Date.now();                    // 1. catat jam saat permintaan masuk

    res.on('finish', () => {                     // 2. "pasang pengintai": dijalankan nanti, saat jawaban selesai dikirim
        const ms = Date.now() - mulai;
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
    });

    next();                                      // 3. lanjutkan ke router tanpa menunggu
}