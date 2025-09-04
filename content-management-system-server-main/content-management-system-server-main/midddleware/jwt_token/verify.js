import jwt from 'jsonwebtoken'
import { AdminModel } from '../../model/admin.js';

// Middleware to verify JWT token
export const Verifytoken = (req, res, next) => {
    const { token } = req.cookies;
    if (!token) return res.status(403).json({ message: 'Your not Authorized!' });
    jwt.verify(token, process.env.JWT_SECRETKEY, (err, user) => {
        if (!user || err) return res.status(403).json({ message: 'Token is not valid' })
        req.user = user;
        next();
    });
}


// Middleware for authentication
export const isAuthentication = async (req, res) => {
    try {
        const { token, role, email } = req.cookies;
        if (!token) {
            return res.status(403).json({ message: 'You are not authorized!' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRETKEY);
        req.user = decoded;
        const { id } = decoded;
        let userInfo = {
            id,
            role,
            email,
        };
        if (role === 'Admin' && id) {
            const admin = await AdminModel.findById(id).select('username email');
            if (!admin) {
                return res.status(404).json({ message: 'Admin not found' });
            }
            userInfo.username = admin.username;
            userInfo.email = admin.email;
        }
        return res.status(200).json(userInfo);
    } catch (err) {
        return res.status(403).json({ message: 'Invalid or expired token', error: err.message });
    }
};


