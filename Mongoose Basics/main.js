import {todo} from "./models/todo.js"
import mongoose from "mongoose"
let a=await mongoose.connect("mongodb://localhost:27017/todo")
import express from "express"
const app=express();
app.get("/toDo",(req,res)=>{
    const Todo= new todo({
        title:"First todo",
        desc:"Hi, this is the first todo",
        isDone:false
    })
    Todo.save()
    res.send("Hello world")
})
app.listen("3000")