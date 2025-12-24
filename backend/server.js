import  express from "express";
import cors from "cors";

import deletecloudinary from "./routes/deletecloundinary.js";
import groqApi from "./routes/groq.js";
import { v2 as cloudinary } from "cloudinary";
const app = express();

app.use(cors());
app.use(express.json());

//Gắn router API Cloudinary
app.use("/api",deletecloudinary);
//Gắn router API Groq SDK
app.use("/api/groq",groqApi);

app.get("/",(req,res)=>{
    res.send("Server OK!");
})

const PORT =5001;
app.listen(PORT,()=>console.log("server chạy cổng",PORT));