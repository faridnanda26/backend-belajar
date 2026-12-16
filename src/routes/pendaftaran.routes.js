import express from 'express';
import * as ctrl from '../controllers/pendaftaran.controller.js';
import { butuhLogin, butuhRole } from '../middleware/auth.js';
import { validasi } from '../middleware/validasi.js';
import { skemaPendaftaran } from '../validators/pendaftaran.validator.js';

const router = express.Router();

router.get('/', ctrl.daftar);
router.post('/', butuhLogin, butuhRole('admin'), validasi(skemaPendaftaran), ctrl.buat)

export default router;