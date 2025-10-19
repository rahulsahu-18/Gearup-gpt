import mongoose from "mongoose"
import { configObj } from "./config.js"

const connectDataBase = async () => {
    try {
        mongoose.connection.on("connected",()=>{
            console.log("mongo db connected sucessfully 🍗")
        })
        mongoose.connection.on("error",()=>{
            console.log("error occoured while connect with db 🙄")
        })
        await mongoose.connect(configObj.DB_URL);
    } catch (error) {
        return {success:false,statusCode:300,message:"connection falid while connecting with database"}
    }
}
export default connectDataBase;