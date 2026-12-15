const express= require ("express")
const app= express()
const port=3000
const article=require("./Routers/article.js")
app.use(express.static('public'))
app.use("/article",article)
app.get("/",(req,res)=>{
    res.send("Got it")
})
app.post("/",(req, res)=>{ //post request created and checked using html file for now
    console.log("This is a post request")
    res.send("Hey this is a post request result")
})
app.put("/",(req, res)=>{ //put request created and checked using html file for now
    console.log("This is a put request")
    res.send("Hey this is a put request result")
})
app.delete("/",(req, res)=>{ //delete request created and checked using html file for now
    console.log("This is a delete request")
    res.send("Hey this is a delete request result")
})
app.get("/index",(req,res)=>{ //this is how we directly send file upon a request we have many another functions for sending like .sendJSON etc...
    res.sendFile("/sendingHTML.html",{root:__dirname})
})
app.listen(port,()=>{

})
//learned about postman software for api testing and debugging, this let us test api without creating entire html file like we need to for post put and delete request