import mongoose from "mongoose";
async function connectDB() {
  try{
    await mongoose.connect('mongodb+srv://nooreinfatima:neha%402004@cluster0.uhm5rgo.mongodb.net/Registration')
    console.log('connect to MongoDB 2');
  }
  catch(error){
    console.log(error)
  }
}

connectDB()

export default connectDB;