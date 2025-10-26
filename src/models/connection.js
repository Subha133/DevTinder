const mongoose = require("mongoose");

const connectionSchema = new mongoose.Schema(
   {
    toId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
    },
    fromId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref:"user",
    },
    status : {
        type : String,
        required : true,
        enum : {
           values : ["interested","ignored","accepted","rejected"],
           message : "{values} is incorrect status type",
        }

    }
   } ,
   {
    timestamps: true,
   }
);

const ConnectionRequestModel = mongoose.model("connection",connectionSchema);

module.exports = ConnectionRequestModel;
