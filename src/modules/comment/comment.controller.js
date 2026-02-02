import { Router } from "express";
import { createBulkComments, findOrCreateComment, updateComment,searchComments, getNewestComments, getCommentDetails } from "./comment.service.js";
export const commentRouter = Router()
commentRouter.post('/comments', async (req, res, next) => {
    const addComments = await createBulkComments(req.body)
    return res.status(200).json('comments added succefully')
})
commentRouter.patch('/comments/:commentId', async (req, res, next) => {
    const updatedomment = await updateComment(req.body, req.params.commentId)
    return res.status(200).json({ msg: 'comments updated succefully', updatedComment: updatedComment })
})
commentRouter.post('/comments/find-or-create', async (req, res, next) => {
    const findOrCreateComment1 = await findOrCreateComment(req.body)
    return res.status(200).json({ msg: 'done', findOrCreateComment1 })

})
commentRouter.get('/comments/search',async(req,res,next)=>{
        return res.status(200).json({ msg: 'done',result: await searchComments(req.query.word) })

})
 
commentRouter.get('/comments/newest/:postId',async(req,res,next)=>{
        return res.status(200).json({ msg: 'done',result: await getNewestComments(req.params.postId) })

})
commentRouter.get('/comments/details/:Id',async(req,res,next)=>{
        return res.status(200).json({ msg: 'done',result: await getCommentDetails(req.params.Id) })

})
