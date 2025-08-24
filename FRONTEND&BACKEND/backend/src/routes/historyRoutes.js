import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import { getUserHistory } from '../controllers/historyController.js';

const router = express.Router();

router.get('/', authMiddleware, getUserHistory);

export default router;
