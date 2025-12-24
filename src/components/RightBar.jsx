import React, { useState,useEffect } from "react";
import { Button, Box,styled } from "@mui/material";
import ListAlbums from "./rightbarmenu/ListAlbums";
import FanAlsoLike from "./rightbarmenu/FanAlsoLike";
import { useJamendo } from "../context/JamendoContext";
import OIP from "../assets/hinh_anh_demo_do_an/OIP.jpg"
const StyledRightBar = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: "#0b0e17",
  width: "100%", // mặc định full width
  overflowY: "hidden",
  maxHeight: "calc(100vh - 80px)",

  // Responsive cho desktop
  [theme.breakpoints.up("sm")]: {
    width: 300,
  },
}));

const RightBar =()=>{
    const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID;
    const { ablums, loadAlbums, loadingAblums } = useJamendo();
    /*useEffect(()=>{
        loadAlbums(["rock","pop-rock","jazz"],8)
        .then((res) => {
        console.log("Fetched ablums in RightBar:", res);
      })
      .catch((e) => console.error(e));
    },[]);*/
    useEffect(() => {
        loadAlbums(["pop", "rock"], 5); 
    }, []);


    const arraysongs=[
        {nameablums:"Danh Sách nhạc",countsongs:"1",nameartist:"OAO"},
        {nameablums:"Danh Sách nhạc",countsongs:"2",nameartist:"Nguyen van b"},
        {nameablums:"Danh Sách nhạc",countsongs:"3",nameartist:"Thin"},
    ];
     const arrayartist=[
        {nameartist:"OAO",nameimg:"",},
        {nameartist:"Nguyen van b",nameimg:"",},
        {nameartist:"Thin",nameimg:"",},
    ];
    // tao ra hai state để use effect gọi api
    const [songs,setSongs]=useState([]);
    const [artists,setArtist]=useState([]);
    // fecth api ablums
    /*useEffect(()=>{
        const fecthAlbums=async()=>{
            try{
                const res=await fetch(`https://api.jamendo.com/v3.0/albums/?client_id=${CLIENT_ID}&format=json&limit=5`);
            }
            catch(error){
                console.log("không thể gọi albums")
            }
        }
    },[]);*/
    return (
        <StyledRightBar >

            {/*<ListAlbums arraysongs={arraysongs}/>
            <FanAlsoLike arrayartist={arrayartist} nameimg={OIP}/>*/}
            {loadingAblums?(
                <div style={{color:"white"}}>Đang tải album..</div>
            ):(<ListAlbums arraysongs={ablums}  loading={loadingAblums}/>)}
            <FanAlsoLike arrayartist={arrayartist} nameimg={OIP}/>
        </StyledRightBar>
    );
};
export default RightBar;