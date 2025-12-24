import React from "react";
import { Button, Box,styled } from "@mui/material";
import { homewhite, addwhite, libwhite, userwhite, arststwhite, albumwhite, listwhite } from "../icon/icon";
import { Link } from "react-router-dom";
const BoxLeftBar = styled(Box)({
  display:"flex",
  flexDirection:"column",
  backgroundColor:"#0b0e17",
  width:"200px",
  alignItems:"center",
  gap:"5px",
});
const LeftBar = () => {
  const menuItems = [
    { icon: homewhite, label: "Trang chủ",path:"/"},
    { icon: listwhite, label: "Gợi ý" ,path:"/category"},
    { icon: libwhite, label: "Thư viện" ,path:"/library"},
    { icon: userwhite, label: "Tài khoản" ,path:"/account"},
    { icon: addwhite, label: "Thêm nhạc" ,path:"/add_music"},
    { icon: arststwhite, label: "Nghệ sĩ" ,path:"/artist"},
    { icon: albumwhite, label: "Albums" ,path:"/albums"},
  ];

  return (
    <BoxLeftBar /*sx={{display: "flex",bgcolor:"primary.main", flexDirection: "column", alignItems: "center", width: "200px",gap: 1,pt: 2,}}*/>
        {menuItems.map((item)=>(
            <Button component={Link} to={item.path} fullWidth key={item.label} variant="text" sx={{ color:"text.primary", fontSize:"12px",px:2,justifyContent:"flex-start", textTransform: "none"}} >
                <Box component="img" alt={item.label} src={item.icon} sx={{width:"16px",height:"16px",mr:1.5}}></Box>{item.label}
            </Button>
        ))}
    </BoxLeftBar>
  );
};

export default LeftBar;
