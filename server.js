const express=require("express")
const app=express()
app.use(express.json());
 app.get("/",(req,res)=>{
    res.send("<h1>Welcome to WabiSkills 9th Round!</h1>")
 })

 app.post("/register", (req, res) => {

    const { fullName, email, course } = req.body;

    res.send(`
    submitted information and send a successful 
        Full Name: ${fullName}
        Email: ${email}
        Course: ${course}
    `);
});
app.listen(3000,()=>{
    console.log("the server runing under port number 3000")
})