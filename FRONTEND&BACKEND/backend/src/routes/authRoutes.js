import express from 'express';
import { register, login } from '../controllers/authController.js';
import validateRequest from '../middlewares/validateRequest.js';
import Joi from 'joi';

const router = express.Router();

const schemas = {
  register: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  }),
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  })
};

router.post('/register', validateRequest(schemas.register), register);
router.post('/login', validateRequest(schemas.login), login);

export default router;
