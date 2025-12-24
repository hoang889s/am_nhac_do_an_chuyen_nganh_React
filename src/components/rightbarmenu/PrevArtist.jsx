import { prevpagewhite } from "../../icon/icon";
import { Box,Button,Typography } from "@mui/material";
const PrevArtist =()=>{
    return(
        <Button sx={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column","&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={prevpagewhite} sx={{width:"16px",height:"16px"}}></Box>
        </Button>
    );
}
export default PrevArtist;