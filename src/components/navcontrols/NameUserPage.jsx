import { Box,Button,Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
const NameUserPage=({nameuser})=>{
    const {user}=useAuth();
    if(!user){
        return(
        <Box sx={{bgcolor:"primary.main",display:"flex",justifyContent:"center",alignItems:"center"}}>
            <Typography sx={{color:"#fff",fontSize:12}}>{nameuser}</Typography>
        </Box>
    );
    }
    return(
       <Box sx={{bgcolor:"primary.main",display:"flex",justifyContent:"center",alignItems:"center"}}>
            <Typography sx={{color:"#fff",fontSize:12}}>{user.displayName}</Typography>
        </Box>
    );
}
export default NameUserPage;