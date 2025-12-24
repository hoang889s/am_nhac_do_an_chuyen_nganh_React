import { useEffect,useState } from "react";
import { Button, Box,CircularProgress,Typography } from "@mui/material";
import ListSong from "./ListSong";
import Banner from "../slidebaritem/Banner";
import Header from "./Header";
import {styled} from "@mui/material/styles";
const StyledBoxListSong = styled(Box)({
    display:"flex",
    justifyContent:"flex-start",
    flexDirection:"column",
    width:"100%",
});
const StyleLoading = styled(Typography)({
    color:"text.primary",
})
const SlideBar =({onSongSelect})=>{
    // mảng bài hát 
    const [songs, setSongs] =useState([]);
    // trạng thái loading
    const [loading,setLoading]=useState(true);
    // mảng nhạc pop hay
    const [songPop,setSongPop]=useState([]);
    // mảng nhạc jazz hay
    const [songJazz,setSongJazz]=useState([]);
    // mảng nhạc rock
    const [songRock,setSongRock]=useState([]);
    // hàm gọi các thể loại của nhạc
    const fecthmusictype =async(tag)=>{
        try{
            const respone = await fetch( `https://api.jamendo.com/v3.0/tracks/?client_id=9ca3ee8c&format=json&limit=10&fuzzytags=${tag}&include=musicinfo+stats`)
            if (!respone.ok){
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data= await respone.json();
            return(
                data.results?.map((track)=>({
                    id:track.id,
                    name:track.name,
                    artist:track.artist_name,
                    img: track.album_image || "https://placehold.co/300x300?text=No+Image",
                    audio: track.audio,
                    duration: track.duration,
                }))||[]
            );
        }
        catch (err){
            console.error("Lỗi khi Tải nhạc")
            return [];
        }
        
    };
    // gọi use Effect cho list nhạc tương ứng
    useEffect (()=>{
        const fetchAll =async()=>{
            try{
                setLoading(true);
                const [songs,pop,rock,jazz]= await Promise.all([fecthmusictype("popular"),fecthmusictype("pop"),fecthmusictype("rock"),fecthmusictype("jazz")]);
                setSongs(songs);
                setSongPop(pop);
                setSongRock(rock);
                setSongJazz(jazz);
            }
            finally{
                setLoading(false);
            }
            
        };
        fetchAll();
    },[])
    //const namelist1 ="Danh sách nhạc ưa thích"
    /*const songcardlist =[
        {name:"Bài hát 1",artist:"nghệ sĩ 1",img:""},
        {name:"Bài hát 2",artist:"nghệ sĩ 2",img:""},
        {name:"Bài hát 3",artist:"nghệ sĩ 3",img:""},
        {name:"Bài hát 4",artist:"nghệ sĩ 4",img:""},
    ]
    const namelist2 ="Danh sách nhạc ưa thích"
    const songcardlist1 =[
        {name:"Bài hát 5",artist:"nghệ sĩ 5",img:""},
        {name:"Bài hát 6",artist:"nghệ sĩ 6",img:""},
        {name:"Bài hát 7",artist:"nghệ sĩ 7",img:""},
        {name:"Bài hát 8",artist:"nghệ sĩ 8",img:""},
    ]*/
    // gọi api useeffect
    /*useEffect(() => {
        const fetchSongs = async () => {
        try {
            // Gọi API Jamendo (sử dụng client_id của bạn)
            const response = await fetch(
            "https://api.jamendo.com/v3.0/tracks/?client_id=9ca3ee8c&format=json&limit=10&fuzzytags=pop&include=musicinfo+stats"
            );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        const mapped = data.results?.map((track) => ({
            id: track.id,
            name: track.name,
            artist: track.artist_name,
            img: track.album_image || "https://placehold.co/300x300?text=No+Image",
            audio: track.audio, // link nghe nhạc mp3
            duration: track.duration,
        }));

            setSongs(mapped || []);
        } catch (error) {
            console.error("Lỗi khi tải nhạc từ Jamendo:", error);
        } finally {
      setLoading(false);
    }
  };

  fetchSongs();
}, []);*/
    return (
        <Box sx={{display:"flex",flexDirection:"column",bgcolor:"primary.main"}}>
            <Header/>
            <Banner/>
            {loading?(
                <Box sx={{textAlign:"center",p:4}}>
                    <CircularProgress/>
                    <Typography sx={{color:"text.primary"}}>Đang tải...</Typography>
                </Box>
            ):(
               <StyledBoxListSong>
                    <ListSong songcardlist={songs} nameList="Bạn có thể thích" onSongClick={onSongSelect}/>
                    <ListSong songcardlist={songPop} nameList="Nhạc Pop" onSongClick={onSongSelect} />
                    <ListSong songcardlist={songRock} nameList="Nhạc Rock" onSongClick={onSongSelect}/>
                    <ListSong songcardlist={songJazz} nameList="Nhạc Jazz" onSongClick={onSongSelect}/>
               </StyledBoxListSong>
            )}
        </Box>
    );
};
export default SlideBar;