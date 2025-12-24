import React from "react";
import { Button,Box } from "@mui/material";
import {prewhite} from "../../icon/icon";
const PrevSong = ({onPrev}) =>{
    return (
        <Button onClick={onPrev} sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={prewhite} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
}
export default PrevSong;