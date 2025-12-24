import { Box,Button,Typography } from "@mui/material";
import { prevpagewhite } from "../../icon/icon";
const PrevPage=()=>{
    return(
        <Button sx={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
            <Box component="img" src={prevpagewhite} sx={{width:"16px",height:"16px"}}></Box>
        </Button>
    );
}
export default PrevPage;