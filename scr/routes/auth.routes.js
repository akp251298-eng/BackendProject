const {Router}= require("express")
const authController = require('../controlers/auth.controler')
const authmeddlewre = require("../middlewares/auth.middlewares")
const authRouter= Router()

authRouter.post('/register',authController.registerUserController)
authRouter.post('/login',authController.loginUserControoller)


authRouter.get('/logout',authController.logoutUserController)

authRouter.get('/get-me',authmeddlewre.authuser,authController.getMeController)


module.exports= authRouter