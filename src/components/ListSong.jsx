import { Button, Box,Typography } from "@mui/material";
import SongCard from "./SongCard";
import {bg1} from "../icon/icon" 
import {styled} from "@mui/material/styles";
const StyleBoxlistsong =styled(Box)({
    display:"flex",
    flexDirection:"row",
    gap:3,
    justifyContent:"flex-start",
    overflowX:"auto",
    padding:"5px",
    scrollbarWidth:"thin",
    "&::-webkit-scrollbar":{height:6},
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#888",
      borderRadius: "10px",
    },
    scrollBehavior:"smooth",//tạo cuộn mượn hơn
    scrollbarColor:"#666 #0b0e17",// màu thumb / track
    "&::-webkit-scrollbar-track":{
        backgroundColor:"transparent",
        borderRadius:10,
    },
    "&::-webkit-scrollbar-thumb":{// khu vực thanh kéo
        backgroundColor:"#666",
        borderRadius:10,
        transition:"background-color 0.3s",
    },
    "&::-webkit-scrollbar-thumb:hover":{
        backgroundColor:"#aaa",
    },
});
const ListSong =({songcardlist,nameList,onSongClick})=>{
    return(
        <Box sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",ml:2,p:3}}>
            <Box sx={{mb:3}}>
                 <Typography sx={{fontSize:"20px",color:"text.primary"}}>
                    {nameList}
                </Typography>
            </Box>
            <StyleBoxlistsong>
                {songcardlist.map((item,idx)=>(
                    <Box  key={`${idx}-${item.name}`} onClick={()=>onSongClick(item)}>
                        <SongCard    nameartist={item.artist} namesong={item.name} nameimg={item.img}/>

                    </Box>
                ))}
            </StyleBoxlistsong>
        </Box>
    );
}
export default ListSong;