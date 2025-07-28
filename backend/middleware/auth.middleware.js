import { User } from "../model/User.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from 'jsonwebtoken'


export const jwtverify = asyncHandler(async(req , res , next) => {
  try {
    const token =  req.cookies?.accesstoken || req.header("Authorization")?.replace("Bearer " , "")
  
    if(!token){
      return res.status(401).json({
          success:false,
          message:'autorization invalid'
      })
    }
  
    const decodedtoken = jwt.verify(token ,process.env.JWT_ACCESS_TOKEN)
  
    const user = await User.findById(decodedtoken?._id).select('-password -refreshtoken')
  
    if(!user){
      return res.status(401).json({
          success:false,
          message:"unauthorized"
      })
    }
  
    req.user = user
    next()
  } catch (error) {
    return res.status(401).json({
        success:false,
        message:'invlid'
    })
  }

})