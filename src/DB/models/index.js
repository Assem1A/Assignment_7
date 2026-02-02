
import { userModel } from "./userModel.js";
import { postModel } from "./postModel.js";
import { commentModel } from "./commentModel.js";

export * from './userModel.js'
export * from './postModel.js'
export * from './commentModel.js'
export const relations = async () => {
    userModel.hasMany(postModel, { foreignKey: 'userID' })
    postModel.belongsTo(userModel, { foreignKey: 'userID' })
    postModel.hasMany(commentModel, { foreignKey: "postId" });
    commentModel.belongsTo(postModel, { foreignKey: "postId" });
    userModel.hasMany(commentModel, { foreignKey: "userId" });
    commentModel.belongsTo(userModel, { foreignKey: "userId" });
} 