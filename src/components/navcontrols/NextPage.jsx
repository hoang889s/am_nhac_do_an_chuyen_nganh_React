import { Box,Button,Typography } from "@mui/material";
import { nextpagewhite } from "../../icon/icon";
const NextPage=()=>{
    return(
        <Button sx={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
            <Box component="img" src={nextpagewhite} sx={{width:"16px",height:"16px"}}></Box>
        </Button>
    );
}
export default NextPage;