import React,{useRef,useState,useEffect} from "react";
import { Button,Box,Typography } from "@mui/material";
import {playwhite1,pausewhite1} from "../../icon/icon";
const PlaySong = ({currentSong,isLoop,onNext,auRef}) =>{
    // trạng thái chơi nhạc
    const [isPlaying,setisPlaying]=useState(false);
    // lưu trữ tránh re-render
    //const auRef = useRef(null);
    //thời gian hiện tại
    //const [currTime,setcurrTime] = useState(0);
    // tổng thời lượng bài nhạc
    //const [duration,setduration]= useState(0);  

    useEffect (()=>{
        const audi = auRef.current;
        if(!audi){
            return;
        }
        // tạm dừng bài hát
        audi.pause();
        //reset bài mới
        audi.load();
        if(isPlaying){
            setTimeout(()=>{
                audi.play().catch((err)=>{
                    console.warn("không thể phát nhạc:",err);
                });
            },200);
        }
    },[currentSong]);

    const handlePlayPause =()=>{
        // nếu chưa render hoặc chưa gán ngoài null sẽ bị lỗi nên phải kiểm tra
        if(!auRef.current){
            return;
        }
        // kiểm tra trạng thái đang phát hoặc tạm dừng
        if(isPlaying){
            auRef.current.pause();
        }
        else{
            auRef.current.play();
        }
        // đảo trạng thái
        setisPlaying(!isPlaying);
    }
    // hàm lặp bài hát 
    const handleEnded =()=>{
        if(!isLoop){
            onNext();
        }
        else{
            auRef.current.currentTime=0;
            auRef.current.play();
        }
    }
    // Gắn listener cho sự kiện onEnded (vì audio nằm ở Footer)
    useEffect (()=>{
        const audi=auRef.current;
        if(audi){
            audi.addEventListener("ended",handleEnded);
        }
        return ()=>{
            if(audi){
                audi.removeEventListener("ended",handleEnded);
            }
        } 
    },[auRef,isLoop]);
    /*// kéo thả thời gian(từ người dùng)
    const handseek=()=>{
        // lấy giá trị từ đầu đến cuối
        const seektime  = parseFloat(e.target.value);
        // cập nhật vào khu không bị re-render
        auRef.current.currentTime=seektime;
        // đặt giá trị mới setcurrtime
        setcurrTime(seektime);
    }
    // chuyển đổi thời gian truyền và time
    const formatTime=(time)=>{
        // nếu thời gian không có thì là 00:00
        if(isNaN(time)){
            return "00:00";
        }
        // tạo phút
        const minutes = Math.floor(time/60);
        // tạo giây
        const seconds = Math.floor(time%60);
        // trả về thời gian 
        return `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`; 
    }*/
    return (
       <Box>
        <Button onClick={handlePlayPause} sx={{display:"flex",flexDirection:"column" ,alignItems:"center",justifyContent:"center" ,width:"16px", height:"16px" ,"&:active":{backgroundColor:"#ACB2AD"}}}>
            <Box component="img" src={isPlaying?pausewhite1:playwhite1} sx={{width:"16px", height:"16px"}}></Box>
        </Button>
        
        {/*<Box sx={{display:"flex", alignItems:"center", justifyContent:"center",gap:1,mt:1,width:"400px"}}>*/}
            {/*<Typography sx={{color:"#fff",fontSize:12}}>
                {formatTime(currTime)}
            </Typography>
            <input type="range" min="0" max={duration||0} value={currTime} onChange={handseek} style={{width:"400px", cursor:"pointer", background:"#FE9900"}}/>
            <Typography sx={{color:"#fff",fontSize:12}}>
                {formatTime(duration)}
            </Typography>
            {/*thẻ audio là ẩn */}
            {/*<audio ref={auRef} src={currentSong.src} onEnded={handleEnded} onTimeUpdate={(e)=>setcurrTime(e.target.currentTime)} onLoadedMetadata={(e)=>setduration(e.target.duration)}/></Box>*/}
       </Box>
    );
}
export default PlaySong;