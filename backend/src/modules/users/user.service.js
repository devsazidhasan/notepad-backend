// src/modules/users/user.service.js
const User = require('./user.model');

const createUser = async (data) => {
    const user = new User(data);
    return user.save();
};

const findByEmail = async (email) => {
    return User.findOne({ email });
};

const findById = async (id) => {
    return User.findById(id);
};

module.exports = { createUser, findByEmail, findById };
