import 'dotenv/config';

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mahasiswaRoutes from './src/routes/mahasiswa.routes.js';
import mataKuliahRoutes from './src/routes/mataKuliah.routes.js';
import pendaftaranRoutes from './src/routes/pendaftaran.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import { logger } from './src/middleware/logger.js';
import { notFound } from './src/middleware/notFound.js';
import { errorHandler } from './src/middleware/errorHandler.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('Halo dari Express!');
});

app.use('/auth', authRoutes);
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/mata-kuliah', mataKuliahRoutes);
app.use('/pendaftaran', pendaftaranRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, (err) => {
    if (err) {
        console.error('Gagal menjalankan server:', err.message);
        process.exit(1);
    }

    console.log(`Server jalan di http://localhost:${PORT}`);
});