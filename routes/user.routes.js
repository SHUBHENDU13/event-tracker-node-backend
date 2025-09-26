import express from 'express'
import { authenticationMiddleware } from '../middlewares/auth.middleware.js';
import { getUserDetails } from '../controllers/user.controller.js'

const router = express.Router();

router.get('/userDetails', authenticationMiddleware, getUserDetails)

export default router;