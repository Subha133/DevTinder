const express = require('express');
const{db}= require('./config/database');
const user = require('./models/user');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const authRouter = require("./Routers/authRouter");
const profileRouter = require("./Routers/profile");
const requestRouter = require("./Routers/request");
const userRouter = require("./Routers/userRouter");



const { userAuth } = require("./middlewares/auth.js");


const app = express();
app.use(express.json());
app.use(cookieParser());


app.use("/", authRouter);  
app.use("/", profileRouter); 
app.use("/", requestRouter); 
app.use("/",userRouter);




//-----------------get user data--------------------------------------------
app.post("/userData",userAuth,(req,res)=>{
    
    try{
     
        
    res.send(req.user.firstName + " send connection request");
    
    
    }catch(err){
        res.status(400).catch("not getting data");
    }

})


//-----------update--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- 
app.patch("/user/:userid",async(req,res)=>{
    const userid = req.params?.userid;
    const data = req.body;
   
       try{
         const ALLOWED_UPDATE = [
         "userid",
        "gender",
        "age",
        "skills",
        "firstName"
    ];
    const isUpdateAllowed = Object.keys(data).every((k)=>ALLOWED_UPDATE.includes(k));
    if(!isUpdateAllowed){
    //    return res.status(400).send("update not allowed");
    throw new Error("update not posseble");
    }

        await user.findByIdAndUpdate({_id:userid},data,{
            returnDocument:"after",

        });
        res.send("done");
    }catch(err){
        res.status(400).send("request failed!");
    }
})
//=====================================================================================================================================================================================================================================

db().then(()=>{
    console.log("database connected");
    app.listen(3000,()=>{
    console.log('port is listening');
});
}).catch((err)=>{
    console.error(err.message || 'request failed');
});


app.use("/",(req,res,next)=>{
    res.status(400).send('route not found');
})
