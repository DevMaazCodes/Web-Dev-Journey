const express= require ("express")
const app= express()
const port=3000
app.use(express.static('public'))
app.get("/",(req,res)=>{
    res.send("Got it")
})
app.post("/",(req, res)=>{
    console.log("This is a post request")
    res.send("Hey this is a post request result")
})
app.listen(port,()=>{

})