const env= require('dotenv').config()
const app = require('./scr/app')
const connect= require('./scr/config/database')

connect()
app.listen(`${process.env.PORT}`,()=>{
    console.log(`server is starting port number ${process.env.PORT}`);
    
})