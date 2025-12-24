import { Box,Button,Typography,Menu,MenuItem,styled } from "@mui/material";
import { settingpagewhite } from "../../icon/icon";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import {signOut} from "../../../firebase";
import {signOut} from "firebase/auth";
import {auth} from "../../../firebase";
const StyleButton=styled(Button)({
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    flexDirection:"column",
})
const SettingPage=()=>{
    const [menu,setMenu]=useState(null);
    const open = Boolean(menu);
    const negative = useNavigate();

    // khi bấm nút cài đặt
    const handleClick=(event)=>{
        setMenu(event.currentTarget);
    };
    // khi thoát
    const handleClose =()=>{
        setMenu(null);
    };
    // hàm logout của firebase
    const handleLogout =async()=>{
       try{
            await signOut(auth);
            negative("/account");
       }
       catch(error){
            console.error("Lỗi đăng xuất:",error);
       }
       handleClose();

    }
    return(
        <Box>
            <StyleButton onClick={handleClick}>
                <Box component="img" src={settingpagewhite} sx={{width:"16px",height:"16px"}}></Box>
            </StyleButton>
            <Menu
                anchorEl={menu}
                open={open}
                onClose={handleClose}
                PaperProps={
                    {
                        elevation:3,
                        sx:{borderRadius:2,minWidth:100,color:"#000 !important",bgcolor:"#fff !important"},
                    }
                }
            >
                <MenuItem onClick={handleLogout}>Đăng xuất</MenuItem>
            </Menu>
        </Box>
    );
}
export default SettingPage;