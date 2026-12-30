const express=require('express');
const router=express.Router();
const {createProject,getAllProjects}=require('../controllers/projectController');
router.post('/create',createProject);
router.get('/all',getAllProjects);
module.exports=router;