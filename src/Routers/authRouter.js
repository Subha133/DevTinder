const express = require('express');
const user = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const {validateSignUpData} = require('../helper/validation');

const authRouter = express.Router();

authRouter.post('/signup',async(req,res)=>{
     
    try{
    //validation of data
        validateSignUpData(req);
        const{firstName,lastName,emailId,password,age,gender} = req.body;
    //encrypt the password
        const passwordHash = await bcrypt.hash(password,10);
        
    //create a new instance of the user model
         const newuser = new user(
            {
                firstName,
                lastName,
                emailId,
                password:passwordHash,
                age,
                gender,
            }
         );
        await newuser.save();
    res.send('user is registered successfully');
    }catch(err){
        res.status(400).send("ERROR : signup failed");
    }
    
    
});

//--------------login api--------------------------------------------
authRouter.post("/login",async(req,res)=>{
 try{
   const{emailId, password} = req.body;
   const userdata = await user.findOne({emailId:emailId}); 
   if(!userdata){
    throw new Error('Invalid credentials');
   }
   const isPasswordValid= await bcrypt.compare(password,userdata.password);
   if(isPasswordValid){
    //create JWT token
    const token =  jwt.sign({_id:userdata._id},"Subha@123");
    //add the token to cookie and send respons to user
    res.cookie("token",token);
    


   res.send("login successful!!!");
   } else{
     throw new Error("Invalid credentials");
   }



 } catch (err) {
  res.status(400).send("ERROR : "+err.message);
 }
});

authRouter.post("/logout",(req,res)=>{
    res.cookie("token", null, {
        expires: new Date(Date.now()),
    });
    res.send("logout successfull!");
})


module.exports = authRouter;