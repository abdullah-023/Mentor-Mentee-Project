const mongoose = require('mongoose');

const menteeSchema = new mongoose.Schema({
    mentorId: {
        type: String,
    },
    name: {
        type: String,
        required: true,
    },
    branch: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
    },
    password: {
        type: String,
        required: true
    },
    year: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }

});

const Mentee = mongoose.model('Mentee', menteeSchema);

module.exports = Mentee;