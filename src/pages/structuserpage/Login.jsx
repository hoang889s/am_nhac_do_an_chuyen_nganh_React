import CloseEye from "../../assets/closeeye.svg?react";
import OpenEye from "../../assets/openeye.svg?react"
import User from "../../assets/user.svg?react";
import {Box,styled,Typography,TextField,Button} from "@mui/material";
import { useState } from "react";
import {auth,googleProvider,facebookProvider,signInWithPopup,signOut,signInWithEmailAndPassword} from "../../../firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { doc, getDoc,collection,query,where,getDocs } from "firebase/firestore";
import {db} from "../../../firebase";
import ProFile from "../ProFile";
const StyleBoxLogin = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    minWidth:"300px",
    border:`2px solid white`,
    borderRadius:"12px",
    minHeight:"600px",
    background:"white",
});
const StyleLoginManual = styled(Box)({
    display:"flex",
    flexDirection:"column",
    minWidth:"280px",
    minHeight:"300px",
    textAlign:"start",
    gap:"10px",
});
const StyleBoxManual = styled(Box)({
    display:"flex",
    flexDirection:"column",
    textAlign:"start",
    gap:"30px",
    justifyContent:"center",
    alignItems:"center",
});
const StyleLoginHeading = styled(Typography)({
    fontSize:"30px",
    color:"black",
});
const StyleBoxHeading = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
});
const StyleNote = styled(Typography)({
    fontSize:"16px",
    color:"black",
})
const StyleLoginAuto = styled(Box)({
    display:"flex",
    flexDirection:"column",
    gap:"6px",
});
const StyleBoxAuto =styled(Box)({
    display:"flex",
    justifyContent:"center",
    flexDirection:"row",
    gap:"6px",
});
const StyleBoxInputHeading =styled(Box)({
    display:"flex",
    flexDirection:"column",
    width:"80%",
    border:`1px solid white`,
})
const StyleBoxforegotPassword = styled(Box)({
    display:"flex",
    flexDirection:"column",
    textAlign:"end",
    gap:"30px",
    justifyContent:"center",
    alignItems:"center",
});
const StyleBoxButtonLogin = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:"20px",
    marginTop:"0",
});
const StyleChillButtonLogin = styled(Box)({
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    border:`1px,solid,white`,
    marginTop:"0",
    width:"50%",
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
})
const StyleBoxIcon = styled(Box)({
    color:"black",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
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
const Login =()=>{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // biến này sẽ đưa người dùng về trang chủ
    const negave = useNavigate();
    // state user
    const {setUser}= useAuth();
    // thêm ẩn hiện password
    const [showPassword,setShowPassword]=useState(false);
    // hiện password
    // trạng thái đăng nhập
    const [islog,setIsLog]=useState(false);
    const handleShowPass=()=>{
        setShowPassword(!showPassword);
    }
    // đăng nhập băng google
    const handleGoogleLogin = async()=>{
        try{
            const result = await signInWithPopup(auth,googleProvider);
            const user = result.user;
            setUser(user);
            console.log("đăng nhập bằng Google",user);
            negave("/");
        }
        catch(error){
            console.error("Lỗi đăng nhập Google:", error);
        }
    };
    const handleFacebookLogin = async()=>{
        try{
            const result = await signInWithPopup(auth,facebookProvider);
            const user = result.user;
            setUser(user);
            console.log("đăng nhập bằng Facebook",user);
            negave("/");
        }
        catch(error){
            console.error("lỗi đăng nhập FaceBook",error);
        }
    }
   /* const handleManualLogin =async(e)=>{
         e.preventDefault();
         if(!email||!password){
            alert("Vui lòng nhập email và mật khẩu");
            return;
         }
         try{
            const q=query(collection(db,"users"),where("email","==",email));
            const querySnapshot=await getDocs(q);
            if(querySnapshot.empty){
                alert("người dùng không tồn tại");
                return;
            }
            const userData =querySnapshot.docs[0].data();
            if(userData.password!==password){
                alert("Mật khẩu không đúng");
                return;
            }
            setUser(userData);
            localStorage.setItem("user",JSON.stringify(userData));
            console.log("đăng nhập thành công");
            setIsLog(true);
            negave("/");
         }
         catch(err){
            console.error("lỗi đăng nhập",err);
            alert("Đăng nhập thất bại");
         }
    };*/
      const handleManualLogin =async(e)=>{
         e.preventDefault();
         try{
            const result = await signInWithEmailAndPassword(auth, email, password);
            console.log("thành công đăng nhập thủ công ");
            negave("/");
         }
         catch (err){
            console.error("lỗi đăng nhập thủ công",err);
         }
    };
   return(
        <form>
            <StyleBoxLogin>
            <StyleLoginManual>
                <StyleBoxHeading>
                    <StyleLoginHeading>Chào mừng trở lại!</StyleLoginHeading>
                    <StyleNote>Hãy đăng nhập bằng tài khoản mật khẩu đã có trước đó</StyleNote>
                </StyleBoxHeading>
                <StyleBoxManual>
                    <StyleBoxInputHeading>
                        <StyleNote>Tài khoản:</StyleNote>
                            <StyleBoxinput>
                                <StyleTextFeild type="text" onChange={(e) => setEmail(e.target.value)} />
                                <StyleBoxIcon>
                                    <User 
                                        width="20" 
                                        height="20"
                                    />
                                </StyleBoxIcon>
                            </StyleBoxinput>
                        </StyleBoxInputHeading>
                    <StyleBoxInputHeading>
                        <StyleNote>Mật khẩu:</StyleNote>
                        <StyleBoxinput>
                            <StyleTextFeild type={showPassword ? "text" : "password"} onChange={(e) => setPassword(e.target.value)} />
                            <StyleBoxIcon onClick={handleShowPass}>
                                  {showPassword ? (<OpenEye width="20" height="20"/>):(<CloseEye width="20" height="20"/>)}
                            </StyleBoxIcon>
                        </StyleBoxinput>
                    </StyleBoxInputHeading>
                </StyleBoxManual>
                <StyleBoxforegotPassword>
                    <StyleBoxInputHeading>
                        <StyleNote>Bạn quên mật khẩu ?</StyleNote>
                    </StyleBoxInputHeading>
                </StyleBoxforegotPassword>
            </StyleLoginManual>
            <StyleBoxButtonLogin>
                <StyleChillButtonLogin>
                    <StyledButton onClick={handleManualLogin}>
                        <StyleNote>Đăng nhập</StyleNote>
                    </StyledButton>
                </StyleChillButtonLogin>
            </StyleBoxButtonLogin>
            <StyleLoginAuto>
                <StyleBoxHeading>Hoặc có thể đăng nhập</StyleBoxHeading>
                <StyleBoxAuto>
                    <StyledButton onClick={handleGoogleLogin}>
                        <StyleNote>Google</StyleNote>
                    </StyledButton>
                    <StyledButton onClick={handleFacebookLogin}>
                        <StyleNote>FaceBook</StyleNote>
                    </StyledButton>

                </StyleBoxAuto>
            </StyleLoginAuto>
        </StyleBoxLogin>
        </form>
    )
}
export default Login;