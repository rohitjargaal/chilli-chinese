import express from "express";
const router = express.Router();
import dotenv from "dotenv";
dotenv.config();
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from "multer";
import { AllDish, CreateDish, DeleteDish, DishDetail, login, UpdateDish } from "../Controllers/AdminController.js";
import { isLogin } from "../middleware/AdminIslogin.js";

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
})
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'Chilli Chinese',
        allowedFormats: ["png", "jpg", "jpeg"]
    },
});

const upload = multer({ storage })


router.post("/login", login);
router.post("/createdish", isLogin, upload.single("image"), CreateDish)
router.get("/alldish", AllDish)
router.get("/alldish/:id", isLogin, DishDetail)
router.put("/alldish/:id", isLogin, upload.single("image"), UpdateDish)
router.delete("/alldish/:id", isLogin, DeleteDish)

export default router