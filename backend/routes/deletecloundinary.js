import express from "express";
//import cloudinary from "cloudinary";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
dotenv.config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
/*cloudinary.config({
    cloud_name: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
    api_key:import.meta.env.VITE_CLOUDINARY_API_KEY,
    api_secret:import.meta.env.VITE_CLOUDINARY_API_SECRET,
});*/
const router =express.Router();
router.post("/delete-file",async(req,res)=>{
    try{
        const {public_id,resource_type}=req.body;
        console.log("Public ID nhận được:", public_id);
        const result = await cloudinary.uploader.destroy(public_id,{
            resource_type:resource_type||"image",
        });
        console.log("Kết quả xoá:", result);
        res.json(result);
    }
    catch(err){
        console.error("lỗi xóa cloudinary :",err);
        res.status(500).json({error:"Xóa thất bại"});
    }
});
export default router;