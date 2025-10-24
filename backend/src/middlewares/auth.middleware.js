// src/middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const User = require('../modules/users/user.model');
const { AppError } = require('../utils/errorHandler');

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer '))
            throw new AppError('Unauthorized', 401);

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        if (!user) throw new AppError('User not found', 401);

        req.user = user;
        next();
    } catch (err) {
        next(new AppError(err.message || 'Authentication failed', 401));
    }
};

module.exports = { authenticate };
