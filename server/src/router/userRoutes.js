import express from 'express'
import { loginUser, logoutUser, registerUser } from '../controller/userController.js';
import isAuthorize from '../middleware/authMiddleware.js';
const userRoute = express.Router();

userRoute.post('/register',registerUser);
userRoute.post('/login',loginUser);
userRoute.post('/logout',isAuthorize,logoutUser);

export default userRoute;