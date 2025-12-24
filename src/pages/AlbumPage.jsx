import {Box,styled, Typography} from "@mui/material";
import SongCardAbl from "../pages/structlibpage/SongCardAbl";
import { useJamendo } from "../context/JamendoContext";
import { useEffect } from "react";
const StyleBoxAbl = styled(Box)({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "white",
  borderRadius: "16px",
  padding: "20px",
  width: "100%",
  height:"700px",
  overflowY: "auto",
});

const StyleBoxListSongAbl = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "100%",
  padding: "10px 0",
  borderBottom: "1px solid #ddd",
});
const AlbumPage = ({onSongSelect}) =>{
    const { ablums, loadAlbums, loadingAblums, error,loadTracks } = useJamendo();
    useEffect(()=>{
        loadAlbums(["rock","pop-rock","jazz"],8)
        .then((res) => {
        console.log("Fetched ablums:", res);
      })
      .catch((e) => console.error(e));
    },[]);
    // hàm lấy album 
    const handlePlayAlbum = async(album)=>{
      try{
        const tracks =await loadTracks(album.id);
        if(tracks.length>0){
          onSongSelect(tracks[0]);
        }
      }
      catch(err){
        console.error("Lỗi lấy tracks",err);
      }
    }
    const albumsArray = Object.values(ablums); // bây giờ là array

     return (
    <StyleBoxAbl>
      {loadingAblums && <div>Đang tải...</div>}
      {error && <div style={{ color: "red" }}>Lỗi: {error}</div>}

      <StyleBoxListSongAbl>
        {Object.entries(ablums).map(([genre, albums]) =>
          albums.map((ab) => (
            <SongCardAbl
              key={ab.id}
              album={ab}
              /*onPlay={() => console.log("Genre:", genre, ab)}*/
              onPlay={() =>  handlePlayAlbum(ab)}
            />
          ))
        )}
      </StyleBoxListSongAbl>
    </StyleBoxAbl>
  );
}
export default AlbumPage;