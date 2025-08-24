import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import { runAnalysis } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/:fileId', authMiddleware, runAnalysis);

export default router;
