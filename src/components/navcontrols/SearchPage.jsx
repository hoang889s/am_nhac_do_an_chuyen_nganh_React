import { Box,Button,Typography } from "@mui/material";
import { searchpageblack } from "../../icon/icon";
const SearchPage=()=>{
    return(
        <Box sx={{bgcolor:"white", display:"flex",flexDirection:"row",borderRadius:"20px",gap:2,padding:"5px",justifyContent:"start"}}>
            <Box component="img" src={searchpageblack} sx={{width:"16px",height:"16px"}}></Box>
            <input type="text" placeholder="Tìm kiếm" style={{width:"100px",fontSize:"14px"}}/>
        </Box>
    );
}
export default SearchPage;