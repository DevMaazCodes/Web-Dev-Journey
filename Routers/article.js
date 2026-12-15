const express=require("express")
const router=express.Router()
router.get("/article",(req,res)=>{
    res.send("My articles")
})
router.get("/article/:slug",(req,res)=>{
    res.send(`Fetch article for ${req.params.slug}`)
})
module.exports=router