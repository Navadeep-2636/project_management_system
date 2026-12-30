const User=require('../models/User');
const createUser = async(req,res) => {
  try{
    const user=await User.create(req.body);
    return res.status(201).json(user);
  }
  catch(err)
  {
   return res.status(400).json({error:err.message});
  }
};
const getAllUsers=async(req,res) =>{
  try {
    console.log("get all users");
    const users=await User.find();
    res.status(200).json(users);
  }catch(err){
    res.status(500).json({error:err.message });
  }
};
module.exports={createUser,getAllUsers};