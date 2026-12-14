const express= require ("express")
const app= express()
const port=3000
app.get("/",(req,res)=>{
    res.send("Got it")
})
app.post("/",(req, res)=>{
    res.send("Hey this is a post request result")
})
app.listen(port,()=>{

})