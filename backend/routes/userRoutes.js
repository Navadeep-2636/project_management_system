const express=require('express');
const router=express.Router();
const {createUser,getAllUsers}=require('../controllers/userController');
// const userController=require();
router.post('/create',createUser);
router.get('/all',getAllUsers);
module.exports=router;
