// require('dotenv').config({path:'./.env'});
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./db/index.js";
const app = express();


/*const connectDB=async()=>{
    try{
       await mongoose.connect(process.env.MONGO_URI/{DB_NAME})
       app.on("error",(error)=>{
        console.log(error);
       });
       console.log("Database connected successfully");

       app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
       });

    }catch(error){
        console.log(error);
        throw error;
    }
} */
connectDB();