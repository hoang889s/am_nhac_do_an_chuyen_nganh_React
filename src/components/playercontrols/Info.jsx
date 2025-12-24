import {Box,Button} from "@mui/material";
import { dotswhite } from "../../icon/icon";
const Info =()=>{
    return(
        <Button sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={dotswhite} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
};
export default Info;