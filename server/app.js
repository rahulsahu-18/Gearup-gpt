import express from "express"
import userRoute from "./src/router/userRoutes.js";
import cookieParser from "cookie-parser";
import resumeRoutes from "./src/router/resumeRoutes.js";
import atsRoute from "./src/router/aiRoutes.js";


const app = express();
app.use(express.json());
app.use(cookieParser());


app.use('/user',userRoute);
app.use('/resume',resumeRoutes);
app.use('/ai',atsRoute);
export default app;