const express= require ('express')
const app= express()
const port=3000
//a middleware is a function that always run regardless of the req and its type. It can be used for logging a request details like date and time for error handling(with an err argument), also used in routes(by doing router.use instead of app in the router file), can be built in (like express.static) and can be exported from third party (using npm install module)
app.use((req,res,next)=>{
    console.log("This is the syntex of a middle ware, req res are request and response, the next argument is a function so that the req can proceed further in the document so it doesnt hang")
    next()
})
app.get("/",(req,res)=>{
   res.send(`Hello home`)
})
app.get("/about",(req,res)=>{
   res.send(`Hello about`)
})
app.get("/contact",(req,res)=>{
   res.send(`Hello contact`)
})
app.listen(port,()=>{

})
