// link = "mongodb+srv://subhajitMaity:Subhajit1@brahmos.wvj6u2r.mongodb.net/"


const mongoose = require('mongoose');


const db = async()=>{
    await mongoose.connect('mongodb+srv://subhajitMaity:Subhajit1@brahmos.wvj6u2r.mongodb.net/devTinder')
}






module.exports = {db}
