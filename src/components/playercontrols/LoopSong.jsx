import React from "react";
import { Button,Box } from "@mui/material";
import {loopwhite} from "../../icon/icon";
const LoopSong = ({isLoop,setisLoop}) =>{
    const handlTogle  = ()=>{
        if(isLoop===true){
            setisLoop(false);
        }
        else{
            setisLoop(true);
        }
        console.log("da bam");
    }
    return (
        <Button onClick={handlTogle} sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={loopwhite} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
    );
}
export default LoopSong;