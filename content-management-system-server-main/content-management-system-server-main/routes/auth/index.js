import express from 'express';
import { forgotPassword, generateCaptcha, loginReq, logoutReq, resetPassword } from '../../services/index.js';
import { isAuthentication } from '../../midddleware/jwt_token/verify.js';

const router = express.Router();

router.post('/generatecaptcha', generateCaptcha);
router.post('/login', loginReq);
router.post('/logout', logoutReq)
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);
router.post('/verify', isAuthentication);

export default router;
