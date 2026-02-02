import { Router } from "express";
import { createPost, deletePost, getAllPostsWithUsersAndComments, getPostsWithCommentsCount } from "./post.service.js";
import { postModel } from "../../DB/models/postModel.js";
export const postRouter=Router()
postRouter.post('/posts',async (req,res,next)=>{
    const post=await createPost(req.body)
    if(!post)return res.status(404).json("this user does not exist")
        else return res.status(201).json("post created succefully ")
})
postRouter.delete('/posts/:id',async(req,res,next)=>{
    const deletedPost=await deletePost(req.params.id,req.body.userid)
 return res.status(200).json({msg:"user deleted succefully",deletedPost})
})
postRouter.get('/posts/details',async(req,res,next)=>{
    const result=await getAllPostsWithUsersAndComments()
     return res.status(200).json({msg:"done",result})

})
postRouter.get('/posts/comment-count',async(req,res,next)=>{
    const result=await getPostsWithCommentsCount()
         return res.status(200).json({msg:"done",result})

})