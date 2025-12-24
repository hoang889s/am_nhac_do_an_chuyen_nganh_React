import {Box,styled,Typography,TextField,Button} from "@mui/material";
import CloseEye from "../../assets/closeeye.svg?react";
import OpenEye from "../../assets/openeye.svg?react";
import User from "../../assets/user.svg?react";
import Mail from "../../assets/iconmail.svg?react";
import { useState } from "react";
import { Password } from "@mui/icons-material";
import {createUserWithEmailAndPassword} from "firebase/auth";
import { doc ,setDoc} from "firebase/firestore";
import {auth,db} from "../../../firebase";
const StyleBoxSignUp = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    minWidth:"300px",
    border:`2px solid white`,
    borderRadius:"12px",
    minHeight:"600px",
    background:"white",
});
const StyleSignUpHeading = styled(Typography)({
    fontSize:"30px",
    color:"black",
});
const StyleNote = styled(Typography)({
    fontSize:"16px",
    color:"black",
});
const StyleBoxHeading = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
});
const StyleBoxInputHeading =styled(Box)({
    display:"flex",
    flexDirection:"column",
    width:"80%",
    border:`1px solid white`,
});
const StyleBoxinput = styled(Box)({
    display:"flex",
    flexDirection:"row",
    width:"100%",
    borderBottom:`1px solid black`,
});
const StyleTextFeild = styled(TextField)({
    color:"black",
    width:"95%",
    "& .MuiOutlinedInput-input": {
        padding: 2,
        color:"black",
    },
    "& .MuiOutlinedInput-root":{
        "& fieldset":{
            border:"none",
        },
        "&:hover fieldset":{
            border:"none",
        },
        "&.Mui-focused fieldset":{
            border:"none",
        }
    }
});
const StyledButton = styled(Button)({
    borderRadius:0,
    textTransform:"none",
    "&:active":{
        boxShadow:"none",
        transform:"none",
    },
    "&:hover":{
        backgroundColor:"inherit",
        boxShadow:"none",
        borderBottom:`1px solid black`,
    },
    "&:focus":{
        outline:"none",
    },
    "& .MuiTouchRipple-root": {
        display: "none",            
    },
});
const StyleBoxIcon = styled(Box)({
    color:"black",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
});
const StyleBoxSign = styled(Box)({
    display:"flex",
    flexDirection:"column",
    textAlign:"start",
    gap:"30px",
    justifyContent:"center",
    alignItems:"center",
});
const StyleButton = styled(Box)({
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    width:"80%",
    border:`1px solid white`,
});
const SignUp =()=>{
    const [showpass,setShowpass] =useState(false);
    const handleShowPass =()=>{
        setShowpass(!showpass);
    };
    // them cac state trang thai dang ky
    const [fullname,setFullname]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    // ham dang ky 
    const handlSignUp = async ()=>{
        try{
            const userCredential=await createUserWithEmailAndPassword(auth,email,password);
            const user= userCredential.user;

            // luu vao database

            await setDoc(doc(db,"users",user.uid),{
                email:user.email,
                name:fullname,
                createat:new Date(),
                password:password,
                isAuthor: true ,
            });
            console.log("thanh cong");
        }
        catch(error){
            console.error("loi dang nhap",error.code,error.message);
        }
    };
    return (

        <form>

            <StyleBoxSignUp>
                <StyleBoxHeading>
                    <StyleSignUpHeading>Bạn chưa có tài khoản</StyleSignUpHeading>
                    <StyleNote>Bạn có thể đăng ký tài khoản để tham gia với các nghệ sĩ khác</StyleNote>
                </StyleBoxHeading>
                <StyleBoxSign>
                    <StyleBoxInputHeading>
                        <StyleNote>Tên tài khoản:</StyleNote>
                            <StyleBoxinput>
                            <StyleTextFeild value={fullname} type="text" onChange={(e)=>setFullname(e.target.value)}/>
                            <StyleBoxIcon>
                                <User width="20" height="20"/>
                            </StyleBoxIcon>
                        </StyleBoxinput>
                    </StyleBoxInputHeading>

                    <StyleBoxInputHeading>
                        <StyleNote>Mật khẩu:</StyleNote>
                        <StyleBoxinput>
                            <StyleTextFeild value={password} type={showpass? "text" :"password"} onChange={(e)=>setPassword(e.target.value)}/>
                            <StyleBoxIcon onClick={handleShowPass}>
                                {showpass ? (<OpenEye width="20" height="20"/>):(<CloseEye width="20" height="20"/>)}
                            </StyleBoxIcon>
                        </StyleBoxinput>
                    </StyleBoxInputHeading>

                    <StyleBoxInputHeading>
                        <StyleNote>Email:</StyleNote>
                        <StyleBoxinput>
                            <StyleTextFeild value={email} type="text" onChange={(e)=>setEmail(e.target.value)}/>
                            <StyleBoxIcon>
                                <Mail width="20" height="20"/>
                            </StyleBoxIcon>
                        </StyleBoxinput>
                    </StyleBoxInputHeading>  

                    <StyleButton>
                        <StyledButton onClick={(e)=>{
                            e.preventDefault();
                            handlSignUp();
                        }}>
                            <StyleNote>Đăng ký</StyleNote>
                        </StyledButton>
                    </StyleButton>
                </StyleBoxSign>         
            </StyleBoxSignUp>
        </form>
    );
}
export default SignUp;