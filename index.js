const express = require("express")
const app = express()

app.get("/",(req,res)=>
{
    res.send("Welcome to the multer file uploader on cloudinary ")
})

app.listen(()=>
{
    console.log("Server is running on 3000 ");
    
})