import mongoose from "mongoose";

const UserSchema=new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:Number,
        required:true
    },
    role:{
        type:String,
        enum:['student','recruiter'],
        required:true
    },
    profile:{
        bio:{type:String},
        skills:[{type:String}],
        resume:{type:String}, //url to resumefile
        resumeOriginalName:{type:String},
        company:{type:mongoose.Schema.Types.ObjectId ,ref:"Company"},
        profilePhoto:{
            type:String,
            default:""
        }
    }
},{timestamps:true});

export const User= mongoose.model('User',UserSchema)