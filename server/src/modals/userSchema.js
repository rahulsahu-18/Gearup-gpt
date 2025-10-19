import mongoose from "mongoose";

const userSechma = new mongoose.Schema({
    name:{
        type:"String",
        required:true
    },
    email:{
        type:"String",
        required:true,
        unique: true,
    },
    password:{
        type:"String",
        required:true
    }
},{timestamps:true});

const userModal = mongoose.model("user",userSechma);
export default userModal;