
const{db}= require('../config/database');
const user = require('../models/user');
const express = require("express");
const router = express.Router();
const { userAuth } = require("../middlewares/auth.js");
const ConnectionRequest = require("../models/connection.js");
const { connection } = require('mongoose');



//send connection request----------------------------------------------------------------------------------------
router.post("/request/send/:status/:toId", userAuth, async(req,res)=>{
  try{  
   const fromId = req.user._id;
   const toId = req.params.toId;
   const status = req.params.status;
   //validate status
   const allowedStatus = ["interested","ignored"];
   if (!allowedStatus.includes(status)){
    // throw new Error(status + " is not accepted");
    return  res.status(400).json ({  message: "invalid status type"});
   };
   const checkUserid = await user.findById(toId);
   if(!checkUserid){
    res.status(404).send("user not found");
   };
   if(toId == fromId){
    throw new Error("cant send friendrequest to yourself");
   }
   //check existing connection request
  const existingConnectionRequest = await ConnectionRequest.findOne({
    $or: [
        {fromId, toId},
        {fromId:toId, toId:fromId},],
  });
  if(existingConnectionRequest){
    return res.status(400).send({message:"duplicate connection request"});
  }
const newRequest = new ConnectionRequest({
   fromId,
    toId,
    status,
});
const data = await newRequest.save() ;
res.json({
    message: "Connection request send successfully",
    data,
});
} catch (err) {
    res.status(400).send("ERROR:"+ err.message);}
});
//accept or reject connection request-------------------------------------------------------------------------------------------------------
router.post("/request/review/:status/:requestId", userAuth, async(req,res)=>{
  try{
    //validate the status
    //subha => rabindra
    //loggedinId = toId
    //status = interested
    const status = req.params.status;
    const requestId = req.params.requestId;
    const allowedStatus = ["accepted","rejected"];
    if(!allowedStatus.includes(status)){
      return res.status(403).json({message:"invalied status type"});
    }
    const loggedinUser = req.user._id;
    const connectionRequest = await ConnectionRequest.findOne({
      _id : requestId,
      status : "interested",
      toId : loggedinUser,

    });
    if(!connectionRequest){
      return res.status(404).json({message : "connection request not found"});
    };
    connectionRequest.status = status;
    const data = await connectionRequest.save();
    res.json({message: "connection is "+ status});


  } catch(err){

  }

  
})


module.exports = router;

