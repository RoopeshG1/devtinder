const mongoose=require("mongoose");

const connectDB=async()=>{ await mongoose.connect("mongodb+srv://roopesh:Roopesh%40123@cluster0.ndd3y05.mongodb.net/devtinder")};

module.exports=connectDB;


