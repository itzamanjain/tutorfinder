import asyncHandler from "../utils/asyncHandler.js";
import { teacher } from "../model/Teacher.model.js";
import { User } from "../model/User.model.js";
import uploadcloudinary from "../utils/cloudinary.js";

const teacherdetails = asyncHandler(async(req , res) => {
    const {subject , batchtime , qualification , experience } = req.body
    console.log(req.body)
    console.log(req.files)
    
    const userId = req.user._id;

    const user = await User.findById(userId)

    if(!user){
        return res.status(400).json({
            success:false,
            message:"User not exsist"
        })
    }
    const thumbnail = req.files?.thumbnail?.[0]?.path
    if(!thumbnail){
        return res.status(400).json({
            success:false,
            message:"thumbnail is required"
        })

    }
    const tumbnailupload = await uploadcloudinary(thumbnail)

    if(!tumbnailupload){
        return res.status(400).json({
            success:false,
            message:"tumbnail is not here"
        })
    }


    const Teachers = await teacher.create({
        subject,
        tumbnail:{
            public_id:tumbnailupload.public_id,
            url:tumbnailupload.secure_url
        },
        experience,
        qualification,
        batchtime,
        user:user._id


    })

    return res.status(200).json({
        success:true,
        message:"details submited",
        Teachers
    })
})

export {teacherdetails}