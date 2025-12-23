import { cloudinary } from "../config/cloudinary.js";
import fs from "fs";
import { User } from "../models/user.models.js";

export const registerUser = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Image required" });
    }

    const { name, email, password, class: userClass } = req.body;

     console.log("request body" , req.body);
     console.log("file body " , req.file);
  
     
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "avatars",
    });
   console.log("result of the cloudinary give us secure url ", result );
  
    fs.unlinkSync(req.file.path);


    const user = await User.create({
      name,
      email,
      password,
      class: userClass,
      img: result.secure_url,
    });
console.log("img url in the internet", result.secure_url);
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    if (req.file && fs.existsSync(req.file.path)) {
  fs.unlinkSync(req.file.path);
}
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
};
