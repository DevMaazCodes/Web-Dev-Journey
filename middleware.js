const express= require ('express')
const app= express()
const port=3000
app.get("/:slug",(req,res)=>{
   res.send(`Hello ${req.params.slug}`)
})
app.listen(port,()=>{})
