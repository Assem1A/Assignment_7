import { commentModel, postModel, userModel } from "../../DB/models/index.js";
import { Op } from "sequelize";

export const createBulkComments = async (comments) => {
    return await commentModel.bulkCreate(comments, {
        validate: false
    });
};
export const updateComment = async (commentId, userId, content) => {
    const comment = await commentModel.findByPk(commentId);

    if (!comment) return "NOT_FOUND";
    if (comment.userId !== userId) return "FORBIDDEN";

    comment.content = content;
    await comment.save();

    return comment;
};
export const findOrCreateComment = async (data) => {
    const { content, userId, postId } = data
    const [comment, created] = await commentModel.findOrCreate({
        where: {
            content: content,
            userId: userId,
            postId: postId
        }
    });

    return { comment, created };
};

export const searchComments = async (word) => {
  return await commentModel.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`
      }
    }
  });
};
export const getNewestComments = async (postId) => {
  return await commentModel.findAll({
    where: { postId },
    order: [['createdAt', 'DESC']],
    limit: 3
  });
};
export const getCommentDetails = async (id) => {
  return await commentModel.findByPk(id, {
    include: [
      {
        model: userModel,
                attributes: ['u_id', 'u_name','u_email']

      },
      {
        model: postModel,
                attributes: ['id', 'title','content']

      }
    ]
  });
};