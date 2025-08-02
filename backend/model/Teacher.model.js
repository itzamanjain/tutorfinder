import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema({

    subject:{
        type:String,
        required:true
    },
    thumbnail:{
        public_id:{
            type:String,
            required:true
        },
        url:{
            type:String,
            required:true
        }
    },
    batchtime:{
        type:String,
        required:true
    },
    qualification:{
        type:String,
        required:true
    },
    experience:{
        type:String,
        required:true
    }

})

export const teacher = mongoose.model('teacher' , TeacherSchema)