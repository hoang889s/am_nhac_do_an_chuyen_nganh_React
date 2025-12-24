import {Box,Button,Typography} from "@mui/material";
import NextArtist from "./NextArtist";
import PrevArtist from "./PrevArtist";


const FanAlsoLike =({arrayartist,nameimg})=>{
    return(
        <Box sx={{display:"flex",justifyContent:"flex-start",flexDirection:"column"}}>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
                <Typography sx={{color:"text.primary",fontSize:16,p:2}}>Nghệ sĩ</Typography>
                <Box sx={{display:"flex",bgcolor:"primary.main",justifyContent:"center",alignItems:"center",flexDirection:"row"}}>
                    <PrevArtist/>
                    <NextArtist/>
                </Box>
            </Box>
            {arrayartist.map((item,idx)=>(
                <Button key={`${idx}-${item.nameimg}`} fullWidth sx={{display:"flex",flexDirection:"row",bgcolor:"primary.main",justifyContent:"flex-start",p:3,alignItems:"center",textAlign:"left","&:active":{backgroundColor:"#ACB2AD"},}}>
                    <Box  component="img" src={nameimg} sx={{width:"32px",height:"32px",borderRadius:"50%",bgcolor:"white",mr:5,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        
                    </Box>
                    <Typography color="text.primary" sx={{fontSize:"12px"}}>{item.nameartist}</Typography>
                </Button>
            ))}
        </Box>
    );
}
export default FanAlsoLike;