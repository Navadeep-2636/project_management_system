const Project=require('../models/Project');
const createProject=async(req, res) => {
  try{
    const project=await Project.create(req.body);
    return res.status(200).json({
      project
    })
  }
  catch(err)
  {
    console.log("Server error at create project");
    return res.status(500).json({
      error:err.message
    })
  }
};
const getAllProjects=async (req, res) => {
  try{
    const projects=await Project.find();
    res.status(200).json(projects);
  } catch(err){
    res.status(500).json({error:err.message});
  }
};
module.exports = {createProject,getAllProjects};
