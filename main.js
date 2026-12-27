import mongoose from "mongoose"
let a=await mongoose.connect("mongodb://localhost:27017/")
import express from "express"
const app=express();
app.get("/",(req,res)=>{
    res.send("Hello world")
})
app.listen("3000")