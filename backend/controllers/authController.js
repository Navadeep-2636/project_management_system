const User=require("../models/User");
const jwt=require("jsonwebtoken");
const register=async (req, res) =>{
try{
    const{name,email,password}=req.body;
    if(!name||!email||!password){
      return res.status(400).json({error:"All fields are required"});
    }
    const userExists=await User.findOne({ email });
    if (userExists){
      return res.status(400).json({ error: "User already exists" });
    }
    const user=await User.create({ name, email, password });
    const token=jwt.sign({ userId: user._id }, process.env.JWT_SECRET,{
      expiresIn: "7d"
    });
    return res.status(201).json({
      message:"User registered successfully",
      user:{id:user._id, name: user.name, email: user.email },
      token
    });
  }catch(error){
    return res.status(500).json({ error: error.message });
  }
};
const login=async(req,res) =>{
  try{
    const{email,password }=req.body;
    if(!email||!password){
      return res.status(400).json({ error: "Email and password are required" });
    }
const user=await User.findOne({ email });
    if(!user){
      return res.status(400).json({error: "Invalid credentials" });
    }
const isPasswordValid=await user.comparePassword(password);
    if (!isPasswordValid){
      return res.status(400).json({error: "Invalid credentials" });
    }
    const token=jwt.sign({userId: user._id }, process.env.JWT_SECRET,{
      expiresIn: "7d"
    });
 return res.status(200).json({
      message: "Login successful",
      user:{id: user._id, name: user.name, email: user.email },
      token
    });
  } catch (error){
    return res.status(500).json({error: error.message });
  }
};
module.exports={register,login };
