import {use, useEffect, useState} from "react";
import {Box,Typography,Button,styled, TextField} from "@mui/material";
import {db} from "../../firebase";
import { collection, addDoc,Timestamp ,setDoc,doc,getDoc} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { Email } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
const StyleBoxParent =styled(Box)({
    display:"flex",
    width:"100%",
    height:"700px",
    justifyContent:"center",
    alignItems:"center",
    background:"white",
    borderRadius:"16px"
});
const StyledBox = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px",
  width: "100%",
  maxWidth: "700px",
  margin: "50px auto",
  padding: "20px",
  borderRadius: "16px",
  backgroundColor: "#fff",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  border:"1px solid black",
});
const StyleButton=styled(Button)({
    backgroundColor:"#000",
    textTransform:"none",

});

const AddMusic = () =>{
    const {user}=useAuth();
    const [file,setFile]=useState(null);
    const [previewName,setPreviewName]=useState("");
    const [imageFile, setImageFile] = useState(null);
    const [previewImage, setPreviewImage] = useState("");
    const [title,setTitle]=useState("");
    const [artist,setArtist]=useState("");
    const [uploading,setUploading]=useState(false);
    const navigate = useNavigate();

    const [isAuthor, setIsAuthor] = useState(false);
    const handleFileChange=(e)=>{
        const selected=e.target.files[0];
        if(selected){
            setFile(selected);
            setPreviewName(selected.name);
        }
    };
    const handleImageChange=(e)=>{
        const selected=e.target.files[0];
        if(selected){
            setImageFile(selected);
            setPreviewImage(URL.createObjectURL(selected));
        }
    };
    const handleUpload=async()=>{
        if(!file||!title||!artist){
            alert("Vui lòng điền đầy đủ thông tin");
            return;
        }
        setUploading(true);
        try{
            const imgForm=new FormData();
            imgForm.append("file",imageFile);
            imgForm.append("upload_preset","musicaudio");
            imgForm.append("cloud_name","dsrtezz8s");
            const imgRes = await fetch(
                "https://api.cloudinary.com/v1_1/dsrtezz8s/image/upload",
                { method: "POST", body: imgForm }
            );

            const imgData = await imgRes.json();
            const imageUrl = imgData.secure_url;

            //up load music
            const formData = new FormData();
            formData.append("file",file);
            formData.append("upload_preset","musicaudio");
            formData.append("cloud_name","dsrtezz8s");
            const res =await fetch(  "https://api.cloudinary.com/v1_1/dsrtezz8s/video/upload",{method:"POST",body:formData,});
            const data=await res.json();
            const musicUrl=data.secure_url;
            // lưu vào fireStore
            await addDoc(collection(db,"songs"),{
                title,
                artist,
                url:musicUrl,
                imgageUrl:imageUrl,
                createAt:Timestamp.now(),
                userId:user.uid,
                uploaderName:user.displayName||"Người dùng ẩn danh"||user.name,
            });
            //luu vao collection users
            await setDoc(
                doc(db,"users",user.uid),{
                lastUploadedSong:{
                    title,
                    url:musicUrl,
                    createAt:Timestamp.now(),
                    idsong:user.uid,
                },
                email:user.email,
            },
            {merge:true}
            );
            alert("Upload bài hát thành công!");
            setFile(null);
            setTitle("");
            setArtist("");
            setPreviewName("");

        }
        catch(error){
            console.error("Lỗi khi tải lên bài hát:",error);
            alert("Upload thất bại!");
        }
        finally{
            setUploading(false);
        }
    };
    useEffect(()=>{
        if(!user){
            navigate("/account");
            return;
        }
        const checkAuthor =async()=>{
            const userDoc = await getDoc(doc(db,"users",user.uid));
            console.log("dd",userDoc);
            if(userDoc.exists()){
                const data=userDoc.data();
                if(data.isAuthor ===true){
                    setIsAuthor(true);
                }
                else{
                    alert("Bạn không có quyền đăng bài !");
                    navigate("/");
                }
            }
            else{
                alert("Thông tin người dùng chưa đủ");
                navigate("/account");
            }
        }
        checkAuthor();

    },[user,navigate]);
    return(
        <StyleBoxParent>
            <StyledBox>
            <Typography variant="h5">Thêm bài hát mới</Typography>
            <TextField  label="Tên bài hát"
                        fullWidth
                        value={title} 
                        onChange={(e)=>setTitle(e.target.value)}
                        InputLabelProps={{style:{color:"#000"}}}
                        InputProps={{style:{color:"#000"}}}
                        />
            <TextField  label="Tên Nghệ sĩ " 
                        fullWidth value={artist} 
                        onChange={(e)=>setArtist(e.target.value)}
                        InputLabelProps={{style:{color:"#000"}}}
                        InputProps={{style:{color:"#000"}}}
                        />
            <input type="file" accept="audio/*" onChange={handleFileChange}/>
            {previewName &&<Typography>File:chọn{previewName}</Typography>}
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {previewImage && <img src={previewImage} width="120" style={{borderRadius:"10px"}} />}
            <StyleButton variant="contained" onClick={handleUpload} disabled={uploading}>
                {uploading ? "Đang tải lên..." : "Tải lên bài hát"}
            </StyleButton>
        </StyledBox>
        </StyleBoxParent>
    )
}
export default AddMusic;