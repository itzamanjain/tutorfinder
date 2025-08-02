import { User } from "../model/User.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import uploadcloudinary from "../utils/cloudinary.js";


const generateAccesstokenandRefreshtoken = async(userId) => {

  try {
      const user = await User.findById(userId)
      const accesstoken = await user.generateAccesstoken()
      const refreshtoken = await user.generateRefreshtoken()
      user.refreshtoken = refreshtoken
      await user.save({validateBeforeSave: false})
  
      return {accesstoken , refreshtoken}
  } catch (error) {
      throw new Error("Something went wrong while generating token")
  }
    
  }



const registeruser = asyncHandler(async(req , res) => {
    const {username , email , number , password , role} = req.body
    console.log('req=>' , req.body)
    console.log('req=>' , req.files)

    if([username,email,number,password , role].some((feilds) => feilds?.trim() === '')){
        return res.status(400).json({
            success:false,
            message:"All feilds are required"
        })
    }

    
    

    const exsistuser = await User.findOne({
        $or:[{username} , {email}]
    })

    if(exsistuser){
        return res.status(401).json({
            success:false,
            message:"User already exsist"
        })
    }

  const avatar =  req.files?.avatar[0]?.path

  if(!avatar){
    return res.status(400).json({
        success:false,
        message:'Avtar is not avilable'
    })
  }

  const uploadavatar = await uploadcloudinary(avatar)

  if(!uploadavatar){
    return res.status(400).json({
        success:false,
        message:"file not uploaded"
    })
  }



 const user = await User.create({
    username:username.toLowerCase(),
    email,
    number,
    password,
    avatar: {
  public_id: uploadavatar.public_id,
  url: uploadavatar.secure_url
},
role,


  })


  const userCreated = await User.findById(user._id).select("-password -refreshtoken")

  if(!userCreated){
    return res.status(500).json({
        success:false,
        message:'User not creATED'
    })
  }

  return res.status(201).json({
    success:true,
    message:"User register successfully",
    userCreated
  })
})

const loginuser = asyncHandler(async(req,res) => {
    const {username , email , password} = req.body

    if(!username && !email && !password){
        return res.status(400).json({
            success:false,
            messgae:'All feilds are required'
        })
    }

   

    const user = await User.findOne({
        $or:[{username} , {email}]
    })

    if(!user){
        return res.status(401).json({
            success:false,
            message:"user does not exsist"

        })
    }

    if(!user.role){
        return res.status(401).json({
            success:false,
            message:"role does not exsist"
        })

    }

    const passwordcheck = await user.isPasswordCorrect(password)

    if(!passwordcheck){
        return res.status(401).json({
            success:false,
            message:"invalid credentials"
        })
    }

    const {accesstoken , refreshtoken} = await generateAccesstokenandRefreshtoken(user._id)

    const loggedinuser = await User.findById(user._id).select('-password -refreshtoken')

    const option = {
        httpOnly:true,
        secure:true
    }

   return res.status(200)
   .cookie('accesstoken' , accesstoken , option)
   .cookie('refreshtoken' , refreshtoken , option)
   .json({
    success:true,
    message:"vaild user",
    user:{
        loggedinuser,
        accesstoken,
        refreshtoken

    }
   })




})

const logoutuser = asyncHandler(async(req,res) => {
   
   await User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshtoken:null
            }
        },
        {
            new:true
        }
    )

    const option = {
        httpOnly:true,
        secure:true
    }

    return res.status(200)
    .clearCookie('accesstoken', option)
    .clearCookie('refreshtoken' , option)
    .json({
        success:true,
        message:'logout sucessfullly'
    })

})

export {registeruser,
    loginuser,
    logoutuser
}