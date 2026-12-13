    const express= require ("express")
    const app=express()
    const port=4000
    //below is a get request, we can have post put or delete as well
    app.get("/:first",(req,res)=>{ //when we use :parameter, we add a paramter to our request which can be used as a variable as done below
        res.send(`hello ${req.params.first}`)
    })
    app.listen(port,()=>{
        console.log("listened")
    })