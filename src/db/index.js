import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try{

       const connection = await mongoose.connect(
            `${process.env.MONGO_URI}/${DB_NAME}`
        );

       console.log(`\n MongoDB connected: ${connection.connection.host}\n`);

    }catch(error){
        console.log("Error connecting to database", error);
        process.exit(1);
    };
    
}

export default connectDB;