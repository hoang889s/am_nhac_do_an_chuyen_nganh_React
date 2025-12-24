import React from "react";
import { Button, Box ,Typography,styled} from "@mui/material";
const StyleBoxList = styled(Box)({
    display:"flex",
    justifyContent:"flex-start",
    flexDirection:"column",
    width:"100%",
    gap:"10px",
    maxHeight:"350px",
    overflowY:"auto",
    overflowX: "hidden",
     scrollbarWidth: "thin",                   // Firefox
    scrollbarColor: "#555 #0b0e17",           // Firefox (thumb, track)

    "&::-webkit-scrollbar": {
        width: "6px",
    },
    "&::-webkit-scrollbar-track": {
        background: "#0b0e17",
    },
    "&::-webkit-scrollbar-thumb": {
        backgroundColor: "#555",
        borderRadius: "10px",
    },
    "&::-webkit-scrollbar-thumb:hover": {
        backgroundColor: "#888",
    },

});
const StyleButtonList = styled(Box)({
    display:"flex",
    gap:"5px",
    width:"100%",
    flexDirection:"column",
    padding:3,
    justifyContent:"flex-start",
    alignItems:"flex-start",
    textAlign:"left",
    backgroundColor:"#0b0e17",
    "&:active":{
        backgroundColor:"#ACB2AD",
    },
    margin:4,
    borderRadius:"10px",

});
const ListAlbums =({arraysongs,loading})=>{
    if(loading){
        return (
            <Typography color="white">Đang tải...</Typography>
        );
    }
    if(!arraysongs||arraysongs.length===0){
        return (
            <Typography color="white">Không có album</Typography>
        );
    }
    const arrayData = Array.isArray(arraysongs)
        ? arraysongs
        : Object.values(arraysongs).flat();
    return(
        <StyleBoxList>
            <Typography sx={{color:"text.primary",fontSize:16,p:2}}>Albums đề xuất</Typography>
            {arrayData.map((item,idx)=>(
                <StyleButtonList key={idx} fullwidth="true" >
                    <Typography color="text.primary" sx={{fontSize:"12px"}}>{item.name}</Typography>
                    <Typography sx={{color:"text.primary",fontSize:"12px"}}>{item.track_count} Bài hát</Typography>
                    <Typography sx={{color:"text.primary",fontSize:"12px"}}>{item.artist_name}</Typography>
                </StyleButtonList>
            ))}
        </StyleBoxList>
    );
}
export default ListAlbums