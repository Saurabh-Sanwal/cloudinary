import express from "express";
import { registerUser } from "../controllers/user.controller.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post(
  "/register",
  upload.single("img"), 
  registerUser
);

export default router;
