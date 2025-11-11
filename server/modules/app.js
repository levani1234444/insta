const mongoose = require('mongoose');

const userData = mongoose.Schema({
    email: {required: true, type: String},
    password: {required: true, type: String}
})

const User = mongoose.model('User', userData);

module.exports = User