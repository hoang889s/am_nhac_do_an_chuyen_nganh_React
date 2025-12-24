import { Button, Box } from "@mui/material";
import { bg2 } from "../icon/icon";
import {bg7} from "../icon/icon";
const Banner =()=>{
    return(
        <Button sx={{display:"flex" ,alignItems:"center",justifyContent:"center"}}>
            <Box component="img" src={bg7} sx={{width:"100%",height:"300px"}}></Box>
        </Button>
    );
}
export default Banner;