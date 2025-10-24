// src/modules/users/user.controller.js
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { AppError } = require('../../utils/errorHandler');
const userService = require('./user.service');

const signToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
};

const register = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return next(new AppError(errors.array()[0].msg, 400));

        const { name, email, password } = req.body;
        const existing = await userService.findByEmail(email);
        if (existing) return next(new AppError('Email already registered', 400));

        const user = await userService.createUser({ name, email, password });
        const token = signToken(user);
        res.status(201).json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email }, token }});
    } catch (err) {
        next(err);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return next(new AppError('Please provide email and password', 400));
        const user = await userService.findByEmail(email);
        if (!user) return next(new AppError('Invalid credentials', 401));
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return next(new AppError('Invalid credentials', 401));
        const token = signToken(user);
        res.json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email }, token }});
    } catch (err) {
        next(err);
    }
};

module.exports = { register, login };
