import cloudinary from '../config/cloudinary.config.js'
import fs from 'node:fs'
const uploadImgInCloude = async (req, res) => {
  try {
    const filePath = req.file.path;
    
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'resumesImage',
      resource_type: 'image'
    });
    
    fs.unlinkSync(filePath);
    res.json({
      message: 'Image uploaded successfully ✅',
      url: result.secure_url,
      public_id: result.public_id
    });
} catch (error) {
    console.error('Cloudinary upload error:', error);
    res.status(500).json({ error: 'Failed to upload image'});
}

};


const deleteImgInCloude = (req,res) => {
 console.log(req.files)
}

export {uploadImgInCloude,deleteImgInCloude};



