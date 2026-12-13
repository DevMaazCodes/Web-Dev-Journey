    const express= require ("express")
    const app=express()
    const port=4000
    //below is a get request, we can have post put or delete as well
    app.get("/",(req,res)=>{
        res.send("Hello guy")
    })
    app.listen(port,()=>{
        console.log("listened")
    })