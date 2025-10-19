import express from 'express';
import multer from 'multer';
import { deleteImgInCloude, uploadImgInCloude } from '../controller/uploadImageController.js';
import { upload } from '../config/multer.config.js';

const uploadImgRoute = express.Router();


uploadImgRoute.post('/upload',upload.single('image'),uploadImgInCloude);
uploadImgRoute.post('/delete',deleteImgInCloude);

export default uploadImgRoute;