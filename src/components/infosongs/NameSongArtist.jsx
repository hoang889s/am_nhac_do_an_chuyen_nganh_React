import {Box,Typography} from "@mui/material";
const NameSongArtist=({nameartist})=>{
    return(
        <Box sx={{bgcolor:"primary.light",}}>
            <Typography sx={{color:"#fff",fontSize:12}}>{nameartist}</Typography>
        </Box>
    );
}
export default NameSongArtist;