const jwt = require("jsonwebtoken");
const tokrnBlackList = require('../models/blacklist.model')
async function authuser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Token not Provides" });
  }

  const isTokenBlachlist= await tokrnBlackList.findOne({token})
   if(isTokenBlachlist){
    res.status(401).json({
        message:"token is invalid"
    })
   }

  try {
    const decoded = jwt.verify(token, "abc123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "invalid token ",
    });
  }
}

module.exports= {authuser}
