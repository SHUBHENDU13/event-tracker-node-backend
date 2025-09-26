import mongoose from "mongoose";

export const connectMongoDB = async(connectionUrl) => {
    try {
        const connection = await mongoose.connect(connectionUrl)
        return connection;
    } catch (error) {
        console.log(error);
        throw new Error(error)
    }
}