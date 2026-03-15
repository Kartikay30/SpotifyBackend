const express=require("express");
const musicController=require("../controllers/music.controllers")
const authMiddleware=require("../middleware/auth.middleware")
const multer=require("multer");

const upload=multer({
    storage:multer.memoryStorage(),
    
})
const router=express.Router();

router.post("/upload",authMiddleware.authArtist,upload.single("music"),musicController.uploadMusic)
router.post("/album",authMiddleware.authArtist,musicController.createAlbum)
module.exports=router;