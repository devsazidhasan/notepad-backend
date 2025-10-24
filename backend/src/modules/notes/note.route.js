// src/modules/notes/note.route.js
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const noteController = require('./note.controller');
const { authenticate } = require('../../middlewares/auth.middleware');

router.use(authenticate);

router.post(
    '/',
    [ body('title').notEmpty().withMessage('Title is required') ],
    noteController.create
);

router.get('/', noteController.list);
router.get('/:id', noteController.getOne);
router.put('/:id', noteController.update);
router.delete('/:id', noteController.remove);

module.exports = router;
