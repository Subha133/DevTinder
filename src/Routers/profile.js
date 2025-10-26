const express = require('express');
const{db}= require('../config/database');
const user = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const authRouter = require("../Routers/authRouter");
const { userAuth } = require("../middlewares/auth.js");




const router = express.Router();

//----------------get profile----------------------------------------------
router.get("/profile",userAuth,  (req,res)=>{
    // const cookies = req.cookies;
    // console.log(cookies);
    // const {token} = cookies;
    // const decodedMessage = await jwt.verify(token,"Subha@123");
    // const{_id}= decodedMessage;
    // console.log("user is : "+_id);
    // const userdata = await user.findById(_id);

//    const { token } = req.cookies;
//    const decodedobj = jwt.verify(token,"Subha@123");
//    const { _id } = decodedobj;
//    const userData = await user.findById(_id);



    const data = req.user;

    res.send(data);
});
module.exports = router;
