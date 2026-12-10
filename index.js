const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config();

const app = express()
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("Connected to mongodb atlas")
})
.catch((err)=>{
    console.log(`server is running on port ${process.env.port ||3000}`)
})





app.listen(process.env.port || 3000 ,()=>{
    console.log(`server is running on port ${process.env.port}`)
})