const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        require: true
    }
})

module.exports = mongoose.model('Chat', chatSchema, 'chats')