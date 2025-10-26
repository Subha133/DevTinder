const jwt = require("jsonwebtoken");
const user = require('../models/user');



// const userAuth = async (req,res,next)=>{
//    try{
//      //Read the token from the req cookies
//     const cookies = req.cookies;
//     const { token } = cookies;
    
//     if(!token){
//         throw new Error("token is not valid");
//     }

//     //Validate the token
//     const decodedMessage = jwt.verify(token,"Subha@123");
//     const { _id } = decodedMessage;

    
//     //Find the user
//     const profileData = await user.findById(_id);
//     if(!profileData){
//         throw new Error("User not found");
//     }
//     req.user = profileData;
//     //pass to next rought
//     next();
//    } catch (err) {
//     res.status(400).send("ERR : " + err.message);
//    }
// };

const userAuth = async (req , res , next) => {

    try{
        //read the token from the req cookies
        const cookies = req.cookies;
        const { token } = cookies;
        
        if(!token) {
            throw new Error("token is not valid");

        }
        //validate the token 
        const decodedMessage = jwt.verify(token, "Subha@123");
        const { _id } = decodedMessage;
        //find the user 
        const profileData = await user.findById(_id);
        if(!profileData) {
            throw new Error("user not found");
        }
        //attach the user data
        req.user = profileData;
        //pass to next rought
        next();
    } catch (err) {
        res.status(400).send("ERR: "+ err.message);
    }
};










module.exports = {userAuth};