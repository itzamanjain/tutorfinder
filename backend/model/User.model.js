import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'


const Userschema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    number:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    avatar:{
        public_id:{
            type:String,
            required:true

        },
        url:{
            type:String,
            required:true
        }
    },

    role:{
        type:String,
        enum:['teacher' , 'student'],
        required:true

    },
   

    refreshtoken:{
        type:String,
    }

})

Userschema.pre("save" , async function (next){
    if(!this.isModified('password')) return null

    this.password = await bcrypt.hash(this.password , 10)
    next()
})
Userschema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password , this.password)
    
} 

Userschema.methods.generateAccesstoken = function(){
   return jwt.sign({
    _id:this._id,
    username:this.username,
    email:this.email,
    number:this.number,
   
    },
    process.env.JWT_ACCESS_TOKEN,

    {
        expiresIn:'10h'
    }

)
    
}
    
Userschema.methods.generateRefreshtoken = function(){
    
   return jwt.sign({
    _id:this._id,
    username:this.username,
    email:this.email,
    number:this.number,
   
    },
    process.env.JWT_REFRESH_TOKEN,

    {
        expiresIn:'7d'
    }

)
    

    
}

export const User = mongoose.model("User" , Userschema)