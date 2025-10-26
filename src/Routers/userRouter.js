const express = require("express");
const router = express.Router();
const { userAuth } = require("../middlewares/auth.js");
const ConnectionRequest = require("../models/connection.js");

router.get("/user/requests/recived",userAuth,async(req , res)=>{
    //get all the pending connection request for the logged in user
    const loggedinUser = req.user;
    const pendingRequests = await ConnectionRequest.find({
        toId : loggedinUser._id,
        status : "interested"
    }).populate("fromId","firstName lastName");
    res.status(400).json({message:"getting connection requests",data : pendingRequests})
})




module.exports = router;