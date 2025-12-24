import {Box,styled,Typography} from "@mui/material";
import { useEffect, useState } from "react";
import Login from "./structuserpage/Login";
import SignUp from "./structuserpage/SignUp";
import LoginIcon from "../assets/loginicon.svg?react";
import {auth} from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import firebase from "firebase/compat/app";
import {doc,onSnapshot, collection, query, where} from "firebase/firestore";
import { db } from "../../firebase.js";
const StyleBoxParent = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"space-between",
    borderRadius:"12px",
    backgroundColor:"",
    minWidth:"700px",
    minHeight:"700px",
});
const StyleBoxIconStart = styled(Box)({
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    width:"100%"
});
const StyleBoxIconChilde = styled(Box)({
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
});
/*const StyleTextHeading = styled(Typography)({
    color:"white",
    fontSize:"25px",
    textAlign:"center",
    transition:"all 0.3s ease ",
    cursor:"pointer",
    "&:hover":{
        transform:"scale(1.05)",
        borderBottom:"2px soloid white",
    }
});*/
const StyleTextHeading = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ active }) => ({
  color: "white",
  fontSize: "25px",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "scale(1.05)",
    borderBottom: "2px solid white",
  },
}));
const UserPage = () =>{
    const {user} =useAuth();
    const [islogin,setislogin]=useState(true);
    // tao mot route dieu huong
    const navigate = useNavigate();
    // tao mot useEffect kiem tra dang nhap hay chua
    useEffect(()=>{
        const unsubsrcribe = onAuthStateChanged(auth,(user)=>{
            if(user){
                navigate("/profile");
            }
        });
    },[navigate]);
    /*useEffect(() => {
        //  CHẶN khi user chưa login
        if (!user || !user.email) return;

        //   Query Firestore users collection theo email
        const q = query(collection(db, "users"), where("email", "==", user.email));

        const unsubDb = onSnapshot(q, (querySnapshot) => {
        if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            console.log("User Firestore changed:", userData);
            navigate("/profile"); // Chỉ navigate khi có document hợp lệ
        } else {
            console.log("Không tìm thấy document user tương ứng");
        }
    });

    //  Cleanup
        return () => unsubDb();
    }, [user, navigate]);*/
    return(
        <StyleBoxParent>
            <StyleBoxIconStart>
                <StyleBoxIconChilde>
                    <StyleTextHeading active={islogin} onClick={()=>setislogin(true)}>Đăng nhập</StyleTextHeading>
                    <LoginIcon width="100" height="100"/>
                    <StyleTextHeading active={islogin} onClick={()=>setislogin(false)}>Đăng ký</StyleTextHeading>
                </StyleBoxIconChilde>
            </StyleBoxIconStart>
            <Box sx={{transition: "all 0.3s ease"}}>
                {islogin?<Login />:<SignUp/>}
            </Box>
            
        </StyleBoxParent>
    )
}
export default UserPage;