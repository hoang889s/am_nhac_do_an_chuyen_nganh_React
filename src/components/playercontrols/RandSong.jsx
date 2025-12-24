import React from "react";
import { Button,Box } from "@mui/material";
import {whiterandom1,randomwhite2} from "../../icon/icon";
const RandSong = ({isRand,onRand}) =>{
    return (
        <Button onClick={onRand} sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={isRand?randomwhite2:whiterandom1} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
}
export default RandSong;