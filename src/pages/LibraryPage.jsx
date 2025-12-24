import { Box, styled, Typography } from "@mui/material";
import SongCarLib from "../pages/structlibpage/SongCardLib";
import { useJamendo } from "../context/JamendoContext";
import { useEffect } from "react";

const StyleBoxLib = styled(Box)({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "white",
  borderRadius: "16px",
  padding: "20px",
  width: "100%",
  height:"700px",
  overflowY: "auto",
});

const StyleBoxListSong = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "100%",
  padding: "10px 0",
  borderBottom: "1px solid #ddd",
});

const LibaryPage = ({onSongSelect}) => {
  const genres = ["rock", "pop", "jazz", "classical", "hip-hop"];
  const { songsByGenre, loadgenre, loadingGenres, error } = useJamendo();

  useEffect(() => {
  loadgenre(genres, 8)
    .then((res) => {
      console.log("Fetched songs:", res);
    })
    .catch((e) => console.error(e));
    }, []);

  return (
    <StyleBoxLib>
      {error && <Typography color="error">Error: {error.message}</Typography>}
      {loadingGenres && <Typography>Đang tải...</Typography>}

      {genres.map((g) => (
        <Box key={g} sx={{ width: "100%", mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
            {g.toUpperCase()}
          </Typography>

          <StyleBoxListSong>
            {(songsByGenre[g] || []).map((t) => (
              <SongCarLib
                key={t.id}
                track={t}
                onPlay={() => onSongSelect(t)}
              />
            ))}
          </StyleBoxListSong>
        </Box>
      ))}
    </StyleBoxLib>
  );
};

export default LibaryPage;
