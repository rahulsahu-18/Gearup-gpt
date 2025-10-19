import express from 'express'
import path from 'node:path'
import { deleteAResume, getMyAllResume, setAResume, updateAResume } from '../controller/resumeController.js';
import isAuthorize from '../middleware/authMiddleware.js';
import { upload } from '../config/multer.config.js';
const resumeRoutes = express.Router();

resumeRoutes.post('/getAll',isAuthorize,getMyAllResume);
resumeRoutes.post('/setOne',isAuthorize,upload.single('image'),setAResume);
resumeRoutes.patch('/updateOne/:id',isAuthorize,upload.single('image'),updateAResume);
resumeRoutes.delete('/deleteOne/:id',isAuthorize,deleteAResume);

export default resumeRoutes;