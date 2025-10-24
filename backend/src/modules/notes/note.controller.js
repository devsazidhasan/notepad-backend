// src/modules/notes/note.controller.js
const { validationResult } = require('express-validator');
const { AppError } = require('../../utils/errorHandler');
const noteService = require('./note.service');

const create = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return next(new AppError(errors.array()[0].msg, 400));

        const data = { title: req.body.title, content: req.body.content || '', user: req.user._id };
        const note = await noteService.createNote(data);
        res.status(201).json({ success: true, data: note });
    } catch (err) {
        next(err);
    }
};

const list = async (req, res, next) => {
    try {
        const notes = await noteService.getNotesByUser(req.user._id);
        res.json({ success: true, data: notes });
    } catch (err) {
        next(err);
    }
};

const getOne = async (req, res, next) => {
    try {
        const note = await noteService.getNoteById(req.params.id, req.user._id);
        if (!note) return next(new AppError('Note not found', 404));
        res.json({ success: true, data: note });
    } catch (err) {
        next(err);
    }
};

const update = async (req, res, next) => {
    try {
        const note = await noteService.updateNote(req.params.id, req.user._id, req.body);
        if (!note) return next(new AppError('Note not found or not authorized', 404));
        res.json({ success: true, data: note });
    } catch (err) {
        next(err);
    }
};

const remove = async (req, res, next) => {
    try {
        const note = await noteService.deleteNote(req.params.id, req.user._id);
        if (!note) return next(new AppError('Note not found or not authorized', 404));
        res.json({ success: true, data: null });
    } catch (err) {
        next(err);
    }
};

module.exports = { create, list, getOne, update, remove };
