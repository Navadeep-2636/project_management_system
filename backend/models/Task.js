const mongoose = require("mongoose");
const TaskSchema=new mongoose.Schema({
  projectId:{type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  title:String,
  description:String,
  startDate:Date,
  endDate:Date,
  status:String,
  assigneeId:{
    type:mongoose.Schema.Types.ObjectId, ref:'User' }
});
const Task=mongoose.model("Task",TaskSchema);
module.exports=Task;
