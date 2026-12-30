const express=require('express');
const router=express.Router();
const {createTask,getTasksByProject}=require('../controllers/taskController');
router.post('/create',createTask);
router.get('/project/:projectId',getTasksByProject);
module.exports=router;