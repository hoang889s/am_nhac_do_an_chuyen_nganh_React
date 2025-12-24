import {Box,styled,Typography,Button} from "@mui/material";
import Playlib from "../../assets/playinlibary.svg?react";
const StyleBoxListAbl =styled(Box)({
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    gap:"10px",
    border:`1px solid black`,
    width:"90%",
    height:"90%",

});
const StyleImgSongAbl = styled(Box)({
    width:"20%",
    height:"80%",
    border:`1px solid black`,
});
const StyleSongAbl =styled(Button)({
    display:"flex",
    justifyContent:"space-between",
    flexDirection:"row",
    width:"100%",
    height:"100px",
    textTransform:"none",
    gap:"10px",
});
const BoxMenuAbl =styled(Box)({
    display:"flex",
    justifyContent:"flex-end",
    flexDirection:"row",
    width:"60%",
    
});
const StyleBoxCategoryAbl =styled(Box)({
    display:"flex",
    flexDirection:"column",
});
const StyleCategoryAbl=styled(Typography)({
    fontSize:"14px",
    color:"black",
});
const SongCarAbl =({album,onPlay})=>{
    //neu track khong ton tai thi tra ve null
    if(!album){
        return null;
    }
    return(
        <StyleSongAbl>
            <StyleImgSongAbl component="img" src={album.image} alt={album.name}></StyleImgSongAbl>
            <StyleBoxCategoryAbl>
                <StyleCategoryAbl>{album.name}</StyleCategoryAbl>
                <StyleCategoryAbl>{album.artist_name}</StyleCategoryAbl>
                <StyleCategoryAbl>{album.genre || "Không rõ thể loại"}</StyleCategoryAbl>
            </StyleBoxCategoryAbl>
            <BoxMenuAbl >
                <Playlib onClick={() => onPlay && onPlay(album)} width="24" height="24"></Playlib>
            </BoxMenuAbl>
        </StyleSongAbl>
    );
}
export default SongCarAbl;   