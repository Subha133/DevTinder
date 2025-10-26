
const mongoose = require('mongoose');
const validator = require('validator');


const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required:true,
        minlength:3,
        maxlength: 20,
    },
    lastName:{
        type: String,
        minlength:2,
        maxlength:20,                                           
    },
    emailId:{
        type: String,
        lowercase:true,
        trim:true,
        required:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error('Invalid email address: '+value);
            }
        }
    },
    password:{
        type: String
    },
    age:{
        type:Number
    },
    gender:{
        type: String
    },
    photoUrl:{
        type: String,
    },
    about:{
        type: String,
        default: "about",
    },
    skills:{
        type:String,
        default: "javascript",
    }
},
{
    timestamps:true,
});

const userModel = mongoose.model('user',userSchema);
module.exports = userModel;