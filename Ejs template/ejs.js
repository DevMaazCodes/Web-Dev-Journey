const express=require('express')
const app=express()
const port=3000
app.set('view engine','ejs') //this is mandatory to use ejs template
app.get('/',(req,res)=>{
    let brand="Maaz"
    let text="CLick here"
    res.render("index",{brand,text}) //we need to use res.render for using ejs and in the second argument we can have the variables we need to pass to the ejs files in the views folder, this will render the ejs files and templates and we can make things dynamic, we can pass any variable even arrays 
})
app.listen(port)