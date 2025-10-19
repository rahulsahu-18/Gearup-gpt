import jwt from "jsonwebtoken";
import { configObj } from "../config/config.js";
const isAuthorize = (req, res, next) => {
  const { token } = req.cookies;
  try {
    const { id } = jwt.verify(token, configObj.JWT_TOKEN);
    req.user = { id }; 
    next();
  } catch (error) {
    res.json({
      success: false,
      statusCode: 300,
      message: "unAuthorize",
    });
  }
};

export default isAuthorize;