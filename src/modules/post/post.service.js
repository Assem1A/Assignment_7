import { seq } from "../../DB/connection.js";
import { commentModel, postModel, userModel } from "../../DB/models/index.js"
export const createPost  = async(body) => {
    const{title,content,userID}=body
    console.log(title,content,userID);
    
    const valid= await userModel.findByPk(userID)
    if(!valid)return valid
    return await postModel.build({
        title,
        content,
        userId:userID
    }).save()
    
}
export const deletePost=async(id,userid)=>{
const post=await postModel.findByPk(id)
console.log(post);
if (!post) return "NOT_FOUND"
if (post.userID !== userid) return "FORBIDDEN"
else await postModel.destroy(({
    where:{
        id,
        userID:userid
    }
}))
 return post

}
export const getAllPostsWithUsersAndComments = async () => {
  return await postModel.findAll({
    attributes: ['id', 'title'], 
    include: [
      {
        model: userModel,
        attributes: ['u_id', 'u_name']  
      },
      {
        model: commentModel,
        attributes: ['id', 'content'] 
      }
    ]
  });
};

export const getPostsWithCommentsCount = async () => {
  return await postModel.findAll({
    attributes: [
      'id',
      'title',
      [seq.fn('COUNT', seq.col('comments.id')), 'commentsCount']
    ],
    include: [
      {
        model: commentModel
      }
    ],
    group: ['post.id']
  });
};