import bcrypt from "bcrypt";
import userModal from "../modals/userSchema.js";
import jwt from "jsonwebtoken";
import { configObj } from "../config/config.js";
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Invalid credentials" });
  }

  try {
    const user = await userModal.findOne({ email });
    if (user) {
      return res.status(409).json({ success: false, message: "User already exists" });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error finding user", error: error.message });
  }

  let newUser;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    newUser = await userModal.create({ name, email, password: hashedPassword });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error creating user", error: error.message });
  }

  const token = jwt.sign({ id: newUser._id }, configObj.JWT_TOKEN, { expiresIn: "7d" });

  res.cookie("token", token, {
    httpOnly: true,
    secure: configObj.PRODUCTON_TYPE === "PRODUCTION",
    sameSite: configObj.PRODUCTON_TYPE === "PRODUCTION" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({ success: true, token, message: "User registered successfully" });
};


const loginUser = async (req, res) => {
  const { email, password } = req.body;
  let user;
  if (!email || !password) {
    return res.status(401).json({
      success: false,
      message: "invalid cradaincial",
    });
  }
  try {
    user = await userModal.findOne({ email });
  } catch (error) {
   return res.status(401).json({
      success: false,
      message: "got error while find the user in login",
    });
  }
  if (!user) {
   return res.status(401).json({
      success: false,
      message: "user not found create",
    });
  }
  let passCorrect;
  try {
    passCorrect = await bcrypt.compare(password, user.password);
  } catch (error) {
   return res.status(401).json({
      success: false,
      message: "error occourd while password compairing",
    });
  }

  if (!passCorrect) {
   return res.status(401).json({
      success: false,
      message: "incorect password...",
    });
  }

  const token = jwt.sign({ id: user._id }, configObj.JWT_TOKEN, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: configObj.PRODUCTON_TYPE === "PRODUCTION",
    sameSite: configObj.PRODUCTON_TYPE === "PRODUCTION" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
 return res.status(201).json({
    success: true,
    token,
    message: "user Login successfully",
  });
};

const logoutUser = (req, res) => {
    try {
        res.clearCookie('token',{
            httpOnly:true,
            secure: configObj.PRODUCTON_TYPE === "PRODUCTION",
           sameSite: configObj.PRODUCTON_TYPE === "PRODUCTION" ? "none" : "lax",
        })   
        return res.status(200).json({
          success: true,
          message: "Logout successful",
    });
    } catch (error) {
        return res.status(500).json({
      success: false,
      message: "Something went wrong during logout",
      error: error.message,
    });
    }   
};

export { registerUser, loginUser, logoutUser };
