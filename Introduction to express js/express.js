    const express= require ("express")
    const app=express()
    const port=4000
    //below is a get request, we can have post put or delete as well
    app.get("/:first",(req,res)=>{ //when we use :parameter, we add a paramter to our request which can be used as a variable as done below
        console.log(req.query)
        res.send(`hello ${req.params.first}`)
    })
    //in our website url we can add query by setting values for things after ?, example /hi?user=maaz&smart=true
    app.listen(port,()=>{
        console.log("listened")
    })
    