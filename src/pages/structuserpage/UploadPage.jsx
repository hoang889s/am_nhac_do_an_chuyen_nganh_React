import { useState } from "react";
import {Box,Typography,Button,styled,TextField} from "@mui/material";
import { BorderBottom, BorderColor } from "@mui/icons-material";
import UpLoad from "../../assets/upload.svg?react";
import EyEani from "../../assets/eyeani.svg?react";
import Camera from "../../assets/camara.svg?react";
const StyleBoxUpload =styled(Box)({
  display:"flex",
  flexDirection:"column",
  alignItems:"center",
  justifyContent:"center",
  gap:"20px",
  width:"100%",
  height:"700px",
  backgroundColor: "white",
  borderRadius: "16px",
  border:"1px solid black",
});
const TextStyle =styled(Typography)({
  fontSize:"20px",
  color:"black",
});
const StyleBoxIMG = styled(Box)({
  border:"1px solid black",
  width:"80%",
})
const StyleBoxInput = styled(Box)({
  display:"flex",
  flexDirection:"column",
  gap:"10px",
  width:"100%",
  padding:"10px",
});
const StyleButton = styled(Button)({
  textTransform: "none",
  width:"100px",
  height:"40px",
  cursor:"pointer",
   borderRadius:0,
    textTransform:"none",
    "&:active":{
        boxShadow:"none",
        transform:"none",
    },
    "&:hover":{
        boxShadow:"none",
        borderBottom:"1px solid black",
    },
    "&:focus":{
        outline:"none",
    },
    "& .MuiTouchRipple-root": {
        display: "none",            
    },

});
const StyleBoxButton = styled(Box)({
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  width:"100%",
  padding:"10px",
});
const BoxCustom =styled(Box)({
  display:"flex",
  flexDirection:"column",
  width:"100px",
  height:"40px",
  "&:hover":{
    borderBottom:"1px solid black",
  },
});
const BoxIMG =styled(Box)({
  width:"80%",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  gap:"10px",
});
const BoxViewImg = styled(Box)({
  display:"flex",
  flexDirection:"column",
  width:"50%",
});
const BoxCamera =styled(Box)({
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  width:"50%",
  flexDirection:"column",
});
const BoxParent = styled(Box)({
  display:"flex",
  flexDirection:"row",
  width:"100%",
})
const UploadPage = ({onFinish})=>{
  const [file,setFile]=useState(null);
  const [previewurl,setPreviewurl]=useState("");
  const handleFileChange=(event)=>{
    const selectFile = event.target.files[0];
    if(selectFile){
      setFile(selectFile);
      setPreviewurl(URL.createObjectURL(selectFile));
    }
  };

  const handleUpload=async()=>{
    if(!file){
      return;
    }
    try{
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "musiclib");
      formData.append("cloud_name", "dsrtezz8s");
      const res= await fetch(
        "https://api.cloudinary.com/v1_1/dsrtezz8s/image/upload",
        { method: "POST", body: formData }
      );
      const data = await res.json();
      const url = data.secure_url;
      if(onFinish){
        onFinish(url);
      }
    }
    catch(error){
      console.error("Lỗi khi tải lên:", error);
    }
  }
  return(
  <StyleBoxUpload >
      <BoxIMG><TextStyle>Thay đổi trang cá nhân</TextStyle></BoxIMG>
      <BoxIMG>
        <UpLoad width={80} height={80} />
        <EyEani width={100} height={100}/>
        <UpLoad width={80} height={80} />
      </BoxIMG>
      <StyleBoxIMG>
        <StyleBoxInput>
          <TextStyle>Đổi ảnh nền</TextStyle>
        <input type="file" onChange={handleFileChange}/>

        {previewurl && (
          <BoxParent>
            <BoxViewImg>
              <TextStyle>Xem trước ảnh:</TextStyle  >
              <img src={previewurl} alt="preview" width={300} />
            </BoxViewImg>
            <BoxCamera>
              <Camera width={100} height={100}></Camera>
            </BoxCamera>
          </BoxParent>
        )}
        </StyleBoxInput>

        <StyleBoxButton>
          <BoxCustom>
            <StyleButton variant="outline" onClick={handleUpload} disabled={!file}>
              <TextStyle>Xong</TextStyle>
            </StyleButton>
          </BoxCustom>
        </StyleBoxButton>
      </StyleBoxIMG>
    </StyleBoxUpload>);
}
export default UploadPage;