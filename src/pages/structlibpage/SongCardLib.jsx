import {Box,styled,Typography,Button} from "@mui/material";
import Playlib from "../../assets/playinlibary.svg?react";
const StyleBoxListSong =styled(Box)({
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    gap:"10px",
    border:`1px solid black`,
    width:"90%",
    height:"90%",

});
const StyleImgSong = styled(Box)({
    width:"20%",
    height:"80%",
    border:`1px solid black`,
});
const StyleSong =styled(Button)({
    display:"flex",
    justifyContent:"space-between",
    flexDirection:"row",
    width:"100%",
    height:"100px",
    textTransform:"none",
    gap:"10px",
});
const BoxMenu =styled(Box)({
    display:"flex",
    justifyContent:"flex-end",
    flexDirection:"row",
    width:"60%",
    
});
const StyleBoxCategory =styled(Box)({
    display:"flex",
    flexDirection:"column",
});
const StyleCategory=styled(Typography)({
    fontSize:"14px",
    color:"black",
});
const SongCarLib =({track,onPlay})=>{
    //neu track khong ton tai thi tra ve null
    if(!track){
        return null;
    }
    return(
        <StyleSong>
            {track.album_image?(<StyleImgSong component="img" src={track.album_image} alt={track.name}></StyleImgSong>):(<StyleImgSong >none</StyleImgSong>)}
            <StyleBoxCategory>
                <StyleCategory>{track.name}</StyleCategory>
                <StyleCategory>{track.artist_name}</StyleCategory>
                <StyleCategory>Thể loại</StyleCategory>
            </StyleBoxCategory>
            <BoxMenu >
                <Playlib onClick={() => onPlay && onPlay(track)} width="24" height="24"></Playlib>
            </BoxMenu>
        </StyleSong>
    );
}
export default SongCarLib;   