import express from 'express'
import { forgotPassword, login,register, resetPassword } from '../controllers/user.controller.js'

const router = express.Router()

router.post('/auth/login',login);
router.post('/auth/register',register);
router.post('/auth/forgetPassword',forgotPassword);
router.post('/auth/reset-password/:token',resetPassword);
export default router