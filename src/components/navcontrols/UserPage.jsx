import { Box,Button,Typography,styled } from "@mui/material";
import { userblack } from "../../icon/icon";
import { useAuth } from "../../context/AuthContext";
const StyleButton = styled(Button)({
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    justifyContent:"center",
});
const StyleBoxImg = styled(Box)({
    backgroundColor:"white",
    borderRadius:"50%",
    width:"20px",
    height:"20px",
});
const StyleImg = styled(Box)({
    width:"100%",
    height:"100%",
    borderRadius:"50%",
});
const UsePage=()=>{
    const {user}=useAuth();
    /*return(
        <Button sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,}}>
            <Box sx={{bgcolor:"white",borderRadius:"50%",width:"20px",height:"20px"}}>
                {user && user.photoURL?(<Box component="img" src={user.photoURL} sx={{width:"100%",height:"100%"}}></Box>):(<Box component="img" src={userblack} sx={{width:"100%",height:"100%"}}></Box>)}
            </Box>
        </Button>
    );*/
    if(!user){
        return(
            <StyleButton>
                <StyleBoxImg>
                    <StyleImg component="img" src={userblack}></StyleImg>
                </StyleBoxImg>
            </StyleButton>
        );
    }
    return(
        <StyleButton>
            <StyleBoxImg>
                <StyleBoxImg>
                    <StyleImg component="img" src={user.photoURL||userblack} alt="User Avartar"></StyleImg>
                </StyleBoxImg>
            </StyleBoxImg>
        </StyleButton>
    );
}
export default UsePage;