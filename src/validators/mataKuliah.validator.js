// src/validators/mataKuliah.validator.js
import Joi from 'joi';

export const skemaMataKuliah = Joi.object({
    kode:      Joi.string().length(4).required(),
    nama:     Joi.string().min(3).max(100).required(),
    sks:      Joi.number().integer().min(1).max(6).default(1).required()
});