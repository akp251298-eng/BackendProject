const userModel = require("../models/use.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const tokrnBlackList = require('../models/blacklist.model')
async function registerUserController(req, res) {
  const { username, email, pass } = req.body;
  if (!username || !email || !pass) {
    return res.status(400).json({
      message: "Please Provide username email pass",
    });
  }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "Account is Already with this  email address or is username ",
    });
  }

  const hash = await bcrypt.hash(pass, 10);

  const user = await userModel.create({
    username,
    email,
    pass: hash,
  });

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    "abc123",
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user registered successfully",
  });
}


async function loginUserControoller(req,res) {
      const {email, pass} = req.body
      const user = await userModel.findOne({email})
      if(!user){
        return res.status(400).json({message:"Invalid email or password"})
      }
        
      const isPasswordvalid=  await bcrypt.compare(pass,user.pass)
      if(!isPasswordvalid){
        return res.status(400).json({
        message:"Invalid email or Password "
        })
      }

      const tokenn =  jwt.sign({id:user._id,
        username:user.username
      },"abc123",{expiresIn:"1d"})

      res.cookie("token",tokenn)
      res.status(200).json({message:"login successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
            
        }
      })

}


async function logoutUserController(req,res) {
    const token = req.cookies.token
    if(token){
       await tokrnBlackList.create({token})
    }
    res.clearCookie("token")
    res.status(200).json({
        message:"User logged out successfully"
    })
}

async function getMeController (req,res){
     const user  = await userModel.findById(req.user.id)
     res.status(200).json({user:{
        message:"user fetch  successfully",
        id:user._id,
        username:user.username,
        email:user.email
     }})
}






module.exports = { registerUserController,
    loginUserControoller,
    logoutUserController,
    getMeController
 };
