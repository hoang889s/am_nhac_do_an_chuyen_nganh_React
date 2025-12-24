import {Box} from "@mui/material";
const NameSongImg=({nameimg})=>{
    return(
        <Box component="img" sx={{width:"50px",height:"50px",mr:2}} src={nameimg}></Box>
    );
}
export default NameSongImg;