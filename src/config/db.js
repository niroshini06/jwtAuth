import mongoose from 'mongoose';

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
    }catch(err) {
        console.error('error connecting to db');
        process.exit(1)
    }
}

export default connectDB;