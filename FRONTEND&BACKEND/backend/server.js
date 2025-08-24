import http from 'http';
import dotenv from 'dotenv';

import app from './app.js';
import connectDB from './config/db.js';
import logger from './config/logger.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

process.on('uncaughtException', err => {
  logger.error(`Uncaught Exception: ${err.message}`);
  process.exit(1);
});

connectDB().then(() => {
  const server = http.createServer(app);

  server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });

  process.on('unhandledRejection', err => {
    logger.error(`Unhandled Rejection: ${err.message}`);
    server.close(() => process.exit(1));
  });

  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down');
    server.close(() => logger.info('Process terminated'));
  });
});
