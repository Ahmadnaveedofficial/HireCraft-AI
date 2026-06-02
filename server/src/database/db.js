import { DB_NAME } from "../constant.js"
import mongoose from "mongoose"

const dbConfig=async () => {
    try {
         const connectionInstance=await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
             console.log(` MongoDB connection !! DB Host: ${
            connectionInstance.connection.host }`);
    } catch (error) {
        console.error("Erro connection in database",error);
        process.exit(1);
    }
}


export default dbConfig 