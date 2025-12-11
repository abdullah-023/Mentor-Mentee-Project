const mongoose = require('mongoose');

const doubtSchema = new mongoose.Schema({
    
    menteeId:{
        type:String,
        required:true,
    },
    menteeName: {
        type:String,
        required:true,
    },
    doubt: {
        type:String,
        required:true,
    },
    body:{
        type:String,
        required:true,
        length:300
    },
    status:{
        type:Boolean,
        default:true,
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});

const doubt = mongoose.model('doubt',doubtSchema);

module.exports = doubt;