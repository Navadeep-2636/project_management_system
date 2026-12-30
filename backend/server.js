const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const bcrypt=require("bcryptjs");
require("dotenv").config();
const app=express();
app.use(cors());
app.use(express.json());

const authMiddleware=require("./middleware/auth");
const projectRoutes=require("./routes/projectRoutes");
const taskRoutes=require("./routes/taskRoutes");
const userRoutes=require("./routes/userRoutes");
const authRoutes=require("./routes/authRoutes");
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/projects",authMiddleware,projectRoutes);
app.use("/api/tasks",authMiddleware,taskRoutes);
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo server is connected"))
.catch((error)=>
    {
        console.log("Mongo connection failed");
        console.log(error);
    });
app.get("/",(req,res)=>{
    return res.send("Employee management server is running..");
})
app.listen(5001,()=>{
    console.log("Server running on port 5001");
});
