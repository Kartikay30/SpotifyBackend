const musicModel=require("../models/music.model")
const albumModel=require("../models/album.model")
const {uploadFile}=require("../services/storage.service")
const jwt =require("jsonwebtoken")

async function uploadMusic(req,res){
  console.log("Cookies received:", req.cookies);
  

     const{title}=req.body;
     const file=req.file;

     const result=await uploadFile(file.buffer.toString("base64"));

     const music=await musicModel.create({
       uri:result.url,
       title,
       artist:req.user.id
     })

     res.status(201).json({
       message:"Music uploaded successfully",
       music:{
           id:music._id,
           title:music.title,
           uri:music.uri,
           artist:music.artist
       }
     })

  }


// api to make album of music created by artists

async function createAlbum(req,res){
    
    const{title,musicIds}=req.body;
    const album=await albumModel.create({
        title,
        artist:req.user.id,
        music:musicIds
    })

    res.status(201).json({
        message:"Album created successfully",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            music:album.musics
        }
    })
   
   }

   


module.exports={uploadMusic,createAlbum}