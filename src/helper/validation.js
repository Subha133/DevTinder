const validator = require('validator');
 const validateSignUpData = (req)=>{

   const {firstName, lastName, emailId,password} = req.body;
   if(!firstName || !lastName){
    throw new Error("require first name & last name.");

   }else if(!validator.isEmail(emailId)){
    throw new Error("enter valid email")
   }else if (!validator.isStrongPassword(password)){
    throw new Error("enter a strong password");
   }

};

module.exports = {
  validateSignUpData
};