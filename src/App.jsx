import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LeftBar from "./components/Leftbar"; 
import RightBar from "./components/Rightbar";
import SlideBar from "./components/Slidebar";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { useState } from "react";
import AddMusic from "./pages/AddMusic";
import AlbumPage from "./pages/AlbumPage";
import Artist from "./pages/Artsts";
import LibaryPage from "./pages/LibraryPage";
import ListPage from "./pages/ListPage";
import UserPage from "./pages/UserPage";
import ProFile from "./pages/ProFile";
import { AuthProvider } from "./context/AuthContext";
import "../firebase";
import { JamendoProvider } from "./context/JamendoContext";
function App() {
  const [currentsong,setcurrentSong]=useState(null);
  return (
  <AuthProvider>
    <JamendoProvider>
       <Router>
    
     <Box sx={{bgcolor:"primary.main",minHeight:"100vh"}}>
        <Grid container spacing={2} sx={{height:"100%",gap:"10px"}}>
          <Grid size={{xs:12,sm:12,md:2,lg:2,xl:2}}>
            <LeftBar sx={{display:{xs:"none",md:"block"}}}/>
          </Grid>
          <Grid size={{xs:12,sm:12,md:7 ,lg:7,xl:7}}>
            {/*<SlideBar onSongSelect={setcurrentSong}/>*/}
            <Routes>
              <Route path="/" element={<SlideBar onSongSelect={setcurrentSong}/>}/>
              <Route path="/category" element={<ListPage/>}/>
              <Route path="/library" element={<LibaryPage onSongSelect={setcurrentSong}/>}/>
              <Route path="/account" element={<UserPage/>}/>
              <Route path="/artist" element={<Artist/>}/>
              <Route path="/albums" element={<AlbumPage onSongSelect={setcurrentSong}/>}/>
              <Route path="/add_music" element={<AddMusic/>}/>
              <Route path="/profile" element={<ProFile onSongSelect={setcurrentSong}/>}/>
            </Routes>
          </Grid>
          <Grid size={{xs:12,sm:12,md:3,lg:3,xl:3}}>
            <RightBar sx={{ display: { xs: "none", md: "block" } }}/>
          </Grid>
          <Grid size ={{xs:12,sm:12,md:12,lg:12,xl:12}}>
            <Footer currentsong={currentsong}/>
          </Grid>
        
      </Grid>
     </Box>
    
   </Router>
  </JamendoProvider>
  </AuthProvider>
  );
}

export default App;
