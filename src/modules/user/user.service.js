import { userModel } from "../../DB/models/index.js"

export const signup = async (body) => {
    const { name, email, password, role } = body
    let errors = []
    if (!name || !email || !password || !role) {
        errors.push('all fields are required')
    }
    if (name.length < 3 || name.length > 50) {
        errors.push('namesss')
    }
    return await userModel.build({
        u_name: name,
        u_password: password,
        u_email: email,
        u_role: role
    }).save()
}
export const createOrUpdate = async (body, id) => {
  const us = await userModel.findByPk(id);

  if (!us) {
    return await signup(body);
  }

  return await userModel.update(
    {
      u_name: body.name,
      u_email: body.email,
      u_password: body.password,
      u_role: body.role ?? "user"
    },
    {
      where: { u_id: id },
      validate: false
    }
  );
};
export const getByEmail=async(par_email)=>{
    const result=await userModel.findOne({where:{u_email:par_email}})
   
     return result
}
export const getExcludeRole=async(id)=>{
    const user =await userModel.findByPk(id,{
        attributes:{
            exclude:["u_role"]
        }
    })
    return user
}