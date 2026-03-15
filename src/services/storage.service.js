const {ImageKit}=require("@imagekit/nodejs");

const ImagekitClient=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file){
    const result=await ImagekitClient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"sopotify_backend/music"
    })
    return result;
}

module.exports={uploadFile}