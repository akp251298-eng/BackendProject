const mongoose = require("mongoose")


const userSchema= new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:[true, "Name is already exists"]
    },
   email:{
     type:String,
     unique:[true,"Account is Already exists with this email Address"],
     required:true
   },
   pass:{
    type:String,
    required:true
   }
   
})

const userModel= mongoose.model("usermodel",userSchema)

module.exports= userModel