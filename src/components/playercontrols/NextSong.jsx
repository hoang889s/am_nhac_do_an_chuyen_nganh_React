import React from "react";
import { Button,Box } from "@mui/material";
import {nextwhite} from "../../icon/icon";
const NextSong = ({onNext}) =>{
    return (
        <Button onClick={onNext} sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={nextwhite} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
}
export default NextSong;