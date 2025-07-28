import {v2 as cloudinary} from "cloudinary"
import fs from 'fs'
import { loadEnvFile } from "process"


cloudinary.config({
    cloud_name:'dvogl4c7a',
    api_key:'248329574647344',
    api_secret:'2iCtnC6yiNpPDIu3QEKEqcHSvw8'
})

const uploadcloudinary = async(localFilePath) => {
    try {
        const response = await cloudinary.uploader.upload(localFilePath , {
            resource_type:"auto"
        })
    
        console.log("file uploaded succesfully" , response.url)
        return response
    } catch (error)
     {
        console.log("error comming" ,error)
        fs.unlinkSync(localFilePath)
        return null
        
    }
}
export default uploadcloudinary