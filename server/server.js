//importing modules
const app = require("./src/app");
const connectDB =require("./src/utils/connectDB");

//config
require("dotenv").config()

app.listen(process.env.PORT,()=>{
    console.log(`Server is running at PORT:${process.env.PORT}`)
    connectDB()
})