import express from 'express'
import { PORT } from '../config/.config.js'
import { seq } from './DB/connection.js'
import "./DB/models/index.js";  
import { relations, userModel } from './DB/models/index.js';
import { commentRouter, postRouter, userRouter } from './modules/index.js';

const bootstrap=async()=>{
    const app=express()
  await  seq.authenticate()
  await relations()
  await seq.sync()
    app.use(express.json())
    app.use('/',userRouter)
    app.use('/',postRouter)
    app.use('/',commentRouter)
    app.get('/',(req,res,next)=>{
        return res.json('fnan')
    })
    app.listen(PORT,()=>{
        console.log(`hla hla hla ${PORT}`);
        
    })
}
export default bootstrap