const express=require("express")
const app=express()
 app.get("/",(req,res)=>{
    res.send("<h1>Welcome to WabiSkills 9th Round!</h1>")
 })

app.listen(3000,()=>{
    console.log("the server runing under port number 3000")
})