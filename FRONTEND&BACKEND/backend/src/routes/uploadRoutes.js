import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import upload from '../middlewares/multerConfig.js';
import { uploadExcelFile } from '../controllers/uploadController.js';

const router = express.Router();

router.post('/', authMiddleware, upload, uploadExcelFile);

export default router;
