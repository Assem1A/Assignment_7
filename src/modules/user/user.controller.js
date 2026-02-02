import { Router } from "express";
import { createOrUpdate, getByEmail, signup,getExcludeRole } from "./user.service.js";
export const userRouter =Router()
userRouter.post('/users/signup',async (req,res,next)=>{
    const user=await signup(req.body);
    return res.status(201).json({msg:"user added succefully",user})
})
userRouter.put('/users/:id',async (req,res,next)=>{
    const user=await createOrUpdate(req.body,req.params.id);
    return res.status(200).json({
        message: "User updated",
        user:user
      });
    
})
userRouter.get('/users/byemail',async(req,res,next)=>{
    const user =await getByEmail(req.query.email)
    if(!user) return res.status(404).json({msg:"user not found"})
  else  return res.status(200).json({msg:"user selected succefully",user})
})
userRouter.get('/users/:id',async(req,res,next)=>{
    const user =await getExcludeRole(req.params.id)
    if(!user) return res.status(404).json({msg:"user not found"})
  else  return res.status(200).json({msg:"user selected succefully",user})
})