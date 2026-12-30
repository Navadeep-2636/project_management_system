const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");

const UserSchema=new mongoose.Schema({
  name:String,
  email: {type:String,unique:true,required:true },
  password: String,
  createdAt:{type:Date,default: Date.now }
});
UserSchema.pre("save",async function() {
  if (!this.isModified("password")) return;
  try {
    this.password=await bcrypt.hash(this.password, 10);
  } catch (error) {
    throw error;
  }
});
UserSchema.methods.comparePassword=async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
const User=mongoose.model("User",UserSchema);
module.exports=User;