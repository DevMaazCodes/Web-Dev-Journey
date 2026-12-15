const express=require("express")
const router=express.Router()
router.get("/",(req,res)=>{
    res.send("My articles")
})
router.get("/:slug",(req,res)=>{
    res.send(`Fetch article for ${req.params.slug}`)
})
module.exports=router