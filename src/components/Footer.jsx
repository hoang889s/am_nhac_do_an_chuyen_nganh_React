
import React, {useState,useRef, useEffect} from "react";
import { Box,Button,Typography } from "@mui/material";
// các components của file playercontrols
import LoopSong from "./playercontrols/LoopSong";
import RandSong from "./playercontrols/RandSong";
import NextSong from "./playercontrols/NextSong";
import PrevSong from "./playercontrols/PrevSong";
import PlaySong from "./playercontrols/PlaySong";
import VolumeSong from "./playercontrols/VolumeSong";
import Info from "./playercontrols/Info";

import NameSongImg from "./infosongs/NameSongImg";
import NameSongText from "./infosongs/NameSongText";
import NameSongArtist from "./infosongs/NameSongArtist";

import OIP from "../assets/hinh_anh_demo_do_an/OIP.jpg"

// các bài hat mẫu
import song1 from "../assets/Arc North ft. Krista Marina - Meant To Be [Official Video] - Arc North.mp3";
import song2 from "../assets/UdieNnx - STRUCT - Phonky Town.mp3";
import song3 from "../assets/Wake - OAO.mp3";

// tạo mảng gồm 3 bài hát tạm thời
const songs =[
    {id:1,src:song1,name:"Meant To Be",nameimg:"OIP.jpg",artist:"Arc North ft.Krista Marina"},
    {id:2,src:song2,name:"UdieNnx",nameimg:"OIP.jpg", artist:"STRUCT"},
    {id:3,src:song3,name:"Wake",nameimg:"OIP.jpg",artist:"OAO"},
];

const Footer =({currentsong})=>{
    // khởi tạo một biến chỉ mục bài hát 
    const [currentIndex,setcurrentIndex] =useState(0);
    // tạo biến trạng thái lặp 
    const [isLoop,setisLoop]= useState(false);
    //tạo biến trạng thái lặp là false
    const [isRand,setisRand] =useState(false);
    // lưu trữ tránh re-render
    const auRef = useRef(null);
    //thời gian hiện tại
    const [currTime,setcurrTime] = useState(0);
    // tổng thời lượng bài nhạc
    const [duration,setduration]= useState(0);
    // thêm playlist
    const [playlist, setPlaylist] = useState([]);
    //xử lý tự động đổi
    useEffect (()=>{
        if(currentsong && auRef.current){
            auRef.current.load();
            auRef.current.play();
        }
    },[currentsong,playlist]);
    // tự đổi playlist
   /* useEffect(() => {
    if(currentsong?.tracks){
        setPlaylist(currentsong.tracks);
        setcurrentIndex(currentsong.currentIndex || 0);
    }
    }, [currentsong]);*/
    // ham tang len bai tiep theo
    const onhandleNext =()=>{
        // đảm bảo bài hát lặp đến cuối sẽ về lại từ đầu
         setcurrentIndex((prevIndex) => {
            // kiểm tra nếu isRand đúng thì làm ngẫu nhiên bài hát thực hiện vòng lặp
            if(isRand){
                // khai báo một số ngẫu nhiên
                let randomIndex;
                // thực hiện lặp đảm bảo không trùng lặp với bài hát hiện tại
                do{
                    randomIndex=Math.floor(Math.random()*songs.length);
                }while(prevIndex===randomIndex &&songs.length>1);
                return randomIndex;
            }
            else{
                return (prevIndex+1)%songs.length;
            }
         });
    }
    // hàm giảm bài trước đó
    const onhandlePrev =()=>{
        setcurrentIndex((nextIndex) => {
            if(isRand){
                let randomIndex
                do{
                    randomIndex=Math.floor(Math.random()*songs.length);
                }while(nextIndex === randomIndex && songs.length>1)
                return randomIndex
            }
            else{
                return (nextIndex-1 +songs.length)%songs.length;
            }
        });
    }
    // hàm bật hoặc tắt random
    const onhandRand=()=>{
        setisRand((prev)=>!prev);
        console.log("đã random");
    }
    // kéo thả thời gian(từ người dùng)
    const handseek=(e)=>{
        // lấy giá trị từ đầu đến cuối
        const seektime  = parseFloat(e.target.value);
        if(auRef.current){
            // cập nhật vào khu không bị re-render
            auRef.current.currentTime=seektime;
            // đặt giá trị mới setcurrtime
            setcurrTime(seektime);
            auRef.current.play();
        }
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
    }
    // hàm lặp bài hát 
    const handleEnded =(e)=>{
        if(isLoop){
            auRef.current.currentTime=0;
            auRef.current.play();
        }
        else{
            onhandleNext();
        }
    }
    console.log("bài hát từ api:", currentsong?.img);
    // Nếu chưa có currentsong → hiển thị bài mặc định
   /* const songToPlay = currentsong || {
        name: "Chưa chọn bài hát",
        artist: "—",
        img: OIP, // ảnh mặc định
        src: songs[currentIndex].src,
  };*/
  /*const songToPlay = currentsong
    ? {
      name: currentsong.name,
    artist: currentsong.artist_name,
      img: currentsong.image,
      src: currentsong.audio,   // SỬA: dùng audio
        }
    : {
      name: songs[currentIndex].name,
      artist: songs[currentIndex].artist,
      img: OIP,
      src: songs[currentIndex].src,
    };*/
   /* const songToPlay = currentsong
  ? {
      name: currentsong.name,
      artist: currentsong.artist_name || currentsong.artist,
      img: currentsong.image || currentsong.album_image || OIP,
      src: currentsong.audio || currentsong.audio_url,
    }
  : {
      name: songs[currentIndex].name,
      artist: songs[currentIndex].artist,
      img: OIP,
      src: songs[currentIndex].src,
    };*/
    let songToPlay={};
    if(currentsong){
        songToPlay.name = currentsong.name;
        songToPlay.artist = currentsong.artist_name || currentsong.artist;
        songToPlay.img = currentsong.img || currentsong.album_image ||OIP;
        songToPlay.src = currentsong.audio || currentsong.audio_url;
    }
    else{
        const song = songs[currentIndex];
        songToPlay.name = song.name;
        songToPlay.artist = song.artist;
        songToPlay.img = OIP;
        songToPlay.src = song.src;
    }
   /*let songToPlay = {};

    if (currentsong) {
        songToPlay = {
            name: currentsong.name,
            artist: currentsong.artist_name || currentsong.artist,
            img: currentsong.img || currentsong.album_image || OIP,
            src: currentsong.audio || currentsong.audio_url,
        };
    }   
    else {
        const song = songs[currentIndex];
        songToPlay = {
            name: song.name,
            artist: song.artist,
            img: OIP,
            src: song.src,
        };
    }*/
    console.log("Bài hát hiện tại:", songToPlay.img);
    return (
        <Box  sx={{padding:"10px",bgcolor:"primary.light",display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
            <Box sx={{display:"flex",flexDirection:"row", alignItems:"center" }}>
                <Box>
                    <NameSongImg nameimg={songToPlay.img||currentsong?.album_image||currentsong?.image||OIP}/>
                </Box>
                <Box>
                    <NameSongText namesong={songToPlay.name}/>
                    <NameSongArtist nameartist={songToPlay.artist}/>
                </Box>
            </Box>
            <Box sx={{bgcolor:"primary.light", display:"flex", flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <Box sx={{display:"flex",flexDirection:"row",alignItems:"center",}}>
                    <RandSong isRand={isRand} onRand={onhandRand}/>
                    <PrevSong onPrev={onhandlePrev}/>
                    <PlaySong currentSong={songs[currentIndex]} isLoop={isLoop} onNext={onhandleNext} auRef={auRef}/>
                    <NextSong onNext={onhandleNext}/>
                    <LoopSong isLoop={isLoop} setisLoop={setisLoop}/>
                </Box>
                <Box sx={{display:"flex", alignItems:"center", justifyContent:"center",gap:1,mt:1,width:"400px"}}>
                    <Typography sx={{color:"#fff",fontSize:12}}>
                        {formatTime(currTime)}
                    </Typography>
                    <input type="range" min="0" max={duration||0} value={currTime} onChange={handseek} style={{width:"400px", cursor:"pointer", background:"#FE9900"}}/>
                    <Typography sx={{color:"#fff",fontSize:12}}>
                        {formatTime(duration)}
                    </Typography>
                    {/*thẻ audio là ẩn */}
                    <audio ref={auRef} src={songToPlay.src||songToPlay?.audio||songToPlay?.audio_url} onEnded={handleEnded} onTimeUpdate={(e)=>setcurrTime(e.target.currentTime)} onLoadedMetadata={(e)=>setduration(e.target.duration)}/>
                </Box>
            </Box>
            <Box sx={{bgcolor:"primary.light",display:"flex",flexDirection:"row",alignItems:"center"}}>
                <VolumeSong/>
                <Info/>
            </Box>
        </Box>
    );
};
export default Footer;