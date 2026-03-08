const userModel=require("../models/user.model");
const jwt=require("jsonwebtoken"); 
const bcryptjs=require("bcryptjs");

async function registerUser(req,res){

    const{username,email,password,role="user"}=req.body;


    const isUserAlreadyExist= await userModel.findOne({
        $or:[
            {username:username},
            {email:email}
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409).json({message:"User already exist"})
    }
     
    const hash=await bcryptjs.hash(password,10);// we are changing the password in to the hash value then that value will be store in the our database.

    const user=await userModel.create({
        username,
        email,
        password:hash,
        role
    })

    const token=jwt.sign({
        id:user._id,
        role:user.role    
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })
}

async function loginUser(req,res){
    const{username,email,password}=req.body;

    const user=await userModel.findOne({
        $or:[
         {username},
         {email}
        ]
    })
    if(!user){
        return res.status(404).json({message:"Invalid credentials"});
    }

    const isPasswordValid=await bcryptjs.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(401).json({message:"Invalid credentials"});
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(200).json({
        message:"User logged in Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
            
        }
    })

}

module.exports={registerUser,loginUser};