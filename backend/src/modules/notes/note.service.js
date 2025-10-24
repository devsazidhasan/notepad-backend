// src/modules/notes/note.service.js
const Note = require('./note.model');

const createNote = async (data) => {
    const note = new Note(data);
    return note.save();
};

const getNotesByUser = async (userId) => {
    return Note.find({ user: userId }).sort({ createdAt: -1 });
};

const getNoteById = async (id, userId) => {
    return Note.findOne({ _id: id, user: userId });
};

const updateNote = async (id, userId, data) => {
    return Note.findOneAndUpdate({ _id: id, user: userId }, data, { new: true });
};

const deleteNote = async (id, userId) => {
    return Note.findOneAndDelete({ _id: id, user: userId });
};

module.exports = { createNote, getNotesByUser, getNoteById, updateNote, deleteNote };
