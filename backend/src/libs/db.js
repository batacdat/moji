import mongoose from 'mongoose';


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
        console.log("Liên kết với database thành công!")

    }
    catch(err) {
        console.error("Lỗi kết nối thất bại:",err);
        process.exit(1);
    }
}







