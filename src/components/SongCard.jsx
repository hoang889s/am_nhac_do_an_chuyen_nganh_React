import { Button, Box,Typography } from "@mui/material";
import {bg1} from "../icon/icon";
import {styled} from "@mui/material/styles";
const StyledBoxSongCard =styled(Box)({
    display:"flex",
    justifyContent:"flex-start",
    flexDirection:"row",
    minWidth:"300px",
    transition:"all 0.3s ease",
    "&:hover":{
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        cursor:"pointer",
        borderRadius:"16px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        transform: "translateY(-4px)",
    }

})
const SongCard =({namesong,nameartist,nameimg})=>{
    return(
        <StyledBoxSongCard>
            <Box component="img" src={nameimg} sx={{maxWidth:"100px",maxHeight:"100px",borderRadius:"20px"}}></Box>
            <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column",mr:5,ml:3}}>
                <Typography sx={{fontSize:"14px",color:"text.primary"}}>{namesong}</Typography>
                <Typography sx={{fontSize:"10px",color:"text.primary"}}>{nameartist}</Typography>
            </Box>
        </StyledBoxSongCard>
    );
}
export default SongCard;