import {Box,Typography} from "@mui/material";
const NameSongText=({namesong})=>{
    return(
        <Box sx={{bgcolor:"primary.light",}}>
            <Typography sx={{color:"#fff",fontSize:12}}>{namesong}</Typography>
        </Box>
    );
}
export default NameSongText;