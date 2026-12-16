import express from 'express';
import * as ctrl from '../controllers/mataKuliah.controller.js';

const router = express.Router();

// Middleware tingkat router: hanya jalan untuk rute di file ini
// router.use((req, res, next) => {
//     console.log('[mataKuliah]', req.method, req.originalUrl);
//     next();
// });

router.get('/', ctrl.daftar);
router.get('/:id', ctrl.detail);

export default router;