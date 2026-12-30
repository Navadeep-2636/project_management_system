const Task=require('../models/Task');
const createTask=async(req,res)=>{
    try{
    const task=await Task.create(req.body);
    res.status(201).json(task);
    }
  catch(err){
    res.status(400).json({error:err.message});
  }
};
const getTasksByProject=async(req,res)=>{
  try{
    const tasks=await Task.find({
    projectId:req.params.projectId
    });
    res.status(200).json(tasks);
  } catch(err){
    res.status(500).json({ error: err.message });
  }
};
module.exports={createTask,getTasksByProject};