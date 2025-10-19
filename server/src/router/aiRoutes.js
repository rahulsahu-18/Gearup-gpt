import express from "express"
import { addSummary, checkingAtsScore, optimizeResume } from "../controller/aiController.js";
const atsRoute = express.Router();

atsRoute.post('/checkATS',checkingAtsScore);
atsRoute.post('/giveDescription',addSummary);
atsRoute.post('/optimizeResume',optimizeResume);

export default atsRoute;
