const mongoose=require("mongoose");
const ProjectSchema = new mongoose.Schema({
  name:String,
  description:String,
  startDate:Date,
  endDate:Date,
  ownerId:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
});

const Project=mongoose.model("Project",ProjectSchema);
module.exports=Project;