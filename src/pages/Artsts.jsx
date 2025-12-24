import { useEffect,useState } from "react";
import { ham_goi_nhieu_nghe_si } from "../api/jamendo";
import { data } from "react-router-dom";
import {Box,styled,Button,Typography} from "@mui/material";
import OIP from "../assets/hinh_anh_demo_do_an/OIP.jpg";
import { collection,getDocs } from "firebase/firestore";
import { db } from "../../firebase";
const BoxArtists = styled(Box)({
    backgroundColor:"white",
    display:"flex",
    gap:"20px",
    width:"100%",
    minWidth:"300px",
    height:"700px",
    overflowY:"auto",
    flexDirection:"column",
    borderRadius:"16px",
});
const StyleText  =styled(Typography)({
    fontSize:"20px",
    color:"black",
})
const StyleBoxChil = styled(Box)({
    backgroundColor:"white",
    display:"flex",
    gap:"20px",
    width:"90%",
    flexDirection:"column",
    alignItems:"center",
    justifyContent:"center",
    marginLeft:"5%",
})
const StyleButtonArtist =styled(Button)({
    textTransform:"none",
    border:"1px solid black",

});
const StyleBoxart = styled(Box)({
    display:"flex",
    flexDirection:"column",
})
const Artist = () =>{
    const [artist,setArtist]=useState({});
    const clientid = import.meta.env.VITE_JAMENDO_CLIENT_ID;
    const fecthJamendo=async()=>{
        const genres = ["rock","pop","jazz","electronic","hiphop", "blues", "country"];
        const jamendoData = await ham_goi_nhieu_nghe_si(clientid, genres, 20);
        return jamendoData;
    };
    const fecthFirebase =async()=>{
        const artistsCol = collection(db,"users");
        const artistSnapshot=await getDocs(artistsCol);
        const firebaseData=artistSnapshot.docs.map((doc)=>{
            const data= doc.data();
            return{
                id:doc.id,
                name:data.name||"Không tên",
                image:data.avatar||"",
                genre:"Tự do",

            };
        });
        const grouped= {};
        firebaseData.forEach((a)=>{
            if(!grouped[a.genre]) grouped[a.genre]=[]
            grouped[a.genre].push(a);
        });
        return grouped;
    }
    useEffect(()=>{
        const loadData = async()=>{
            const [jamendoArtists,firebaseArtists]=await Promise.all([
                fecthJamendo(),
                fecthFirebase(),
            ]);
            const merged={...jamendoArtists};
            Object.entries(firebaseArtists).forEach(([genre,list])=>{
                if(!merged[genre]) merged[genre]=[];
                merged[genre]=[...merged[genre],...list];
            });
            setArtist(merged);
        }
        loadData();
    },[]);
    return(
        <BoxArtists>
            <StyleText variant="h2">Trang nghệ sĩ</StyleText>
            <StyleBoxChil>
                {Object.keys(artist).length===0?(<p>Đang tải...</p>):(
                Object.entries(artist).map(([genre,list])=>(
                    <div key={genre}>
                        <StyleText variant="h2">Thể loại {genre}</StyleText>
                        <div style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
                            {list.map((a)=>(
                                <StyleButtonArtist key={a.id}>
                                    <StyleBoxart>
                                        <img src={a.image && a.image.trim() !== "" ? a.image : OIP} width="120"/>
                                        <h4>{a.name}</h4>
                                    </StyleBoxart>
                                </StyleButtonArtist>
                            ))}
                        </div>
                    </div>
                ))
            )}
            </StyleBoxChil>
        </BoxArtists>
    );
}
export default Artist;