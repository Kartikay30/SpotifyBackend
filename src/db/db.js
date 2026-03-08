const mongoose=require("mongoose");


async function connectDB(){


    try{
     await mongoose.connect(process.env.MONGO_URI)
     console.log("Mongoose connection successful")
    }catch(error){
      console.log("Mongoose connection error",error);
    }
}

module.exports=connectDB;