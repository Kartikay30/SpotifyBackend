const jwt =require("jsonwebtoken")


async function authArtist(req,res,next){

    const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
          message:"unauthorized"  
        })
    }

    try{
        const decode=jwt.verify(token,process.env.JWT_SECRET);
        if(decode.role!="artist"){
            return res.status(403).json({
                message:"you are not authorized to upload music"
            })
        }
        req.user=decode;
        next();
    }catch(error){
        console.log(error);
        return res.status(401).json({
            message:"unauthorized"
        })
    }
}

module.exports={authArtist};
