import {Box,Button} from "@mui/material";
import { speakerwhite } from "../../icon/icon";
const VolumeSong=()=>{
    return(
        <Button sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={speakerwhite} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
}
export default VolumeSong;