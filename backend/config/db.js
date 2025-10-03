import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Database Connected: ${connect.connection.host}`)
    } catch (error) {
        console.log(`Error: ${error.message}`)
        process.exit(1) //1 mean failure and 0 mean success
    }
}