// src/modules/users/user.route.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const userController = require('./user.controller');

router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email required'),
        body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
    ],
    userController.register
);

router.post('/login', userController.login);

module.exports = router;
