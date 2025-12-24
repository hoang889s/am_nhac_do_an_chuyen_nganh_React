import {Box,styled,Button,Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { userblack } from "../icon/icon";
import { use, useEffect, useState } from "react";
import UploadPage from "./structuserpage/UploadPage";
import { getAuth,updateProfile } from "firebase/auth";
import { setDoc,doc,collection,query,where,getDocs,getDoc,deleteDoc } from "firebase/firestore";
import { db } from "../../firebase.js";
import Edit from "../assets/edit.svg?react";
import Remove from "../assets/remove.svg?react";
import Play from "../assets/playinlibary.svg?react";
import OIP from "../assets/hinh_anh_demo_do_an/OIP.jpg"
const StyledBoxProFile =styled(Box)({
    display:"flex",
    flexDirection:"column",
    backgroundColor:"white",
    width:"100%",
    minWidth:"300px",
    minHeight:"700px", 
    borderRadius:"16px",
    overflowY:"auto",
    justifyContent:"center",
    alignItems:"center",
    "&::-webkit-scrollbar":{height:6},
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#888",
      borderRadius: "10px",
    },
    scrollBehavior:"smooth",//tạo cuộn mượn hơn
    scrollbarColor:"#666 #0b0e17",// màu thumb / track
    "&::-webkit-scrollbar-track":{
        backgroundColor:"transparent",
        borderRadius:10,
    },
    "&::-webkit-scrollbar-thumb":{// khu vực thanh kéo
        backgroundColor:"#666",
        borderRadius:10,
        transition:"background-color 0.3s",
    },
    "&::-webkit-scrollbar-thumb:hover":{
        backgroundColor:"#aaa",
    },
});
const BoxAvatarandMenu  = styled(Box)({
    display:"flex",
    justifyContent:"space-between",
    flexDirection:"row",
    border:`1px solid black`,
    width:"80%",
    height:"100%",
    padding:"10px",
    gap:"5px",
});
const BoxAvatar = styled(Box)({
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    border:`1px solid black`,
    width:"50%",
    height:"80%",
    padding:"10px",
    flexDirection:"column",
    gap:"10px",
});
const Avatar = styled(Box)({
    width:"200px",
    height:"200px",
    border:`1px solid black`,
    borderRadius:"50%",
});
const StyleButton = styled(Button)({
    width:"200px",
    border:`1px solid black`,
    height:"40px",
    textTransform:"none",
}); 
const BoxMenu =styled(Box)({
    display:"flex",
    justifyContent:"space-between",
    alignItems:"end",
    border:`1px solid black`,
    width:"50%",
    height:"80%",
    padding:"10px",
    flexDirection:"column",
    gap:"10px"
});
const BoxSong= styled(Box)({
    gap:"10px",
    display:"flex",
    width:"80%",
    height:"200px",
    flexDirection:"column",
    alignItems:"center",
    border:`1px solid black`,
    overflowY:"auto",
    "&::-webkit-scrollbar": {
        width: "8px",        // độ dày scrollbar
    },
    "&::-webkit-scrollbar-track": {
        background: "#f1f1f1", // màu track
        borderRadius: "4px",
    },
    "&::-webkit-scrollbar-thumb": {
        background: "#888",  // màu thumb
        borderRadius: "4px",
    },
    "&::-webkit-scrollbar-thumb:hover": {
        background: "#555",  // hover thumb
    }
});
const StyleName =styled(Typography)({
    fontSize:"20px",
    color:"black",
    textAlign:"center",
});
const StyleBietDanh =styled(Typography)({
    fontSize:"15px",
    color:"black",
});
const BoxOther =styled(Box)({
    display:"flex",
    justifyContent:"space-between",
    flexDirection:"row",
    width:"100%",
});
const StyleBoxMySong =styled(Box)({
    width:"80%",
    padding:"5px",
    border:"1px solid black",
    borderRadius:"10px",
    display:"flex",
    alignItems:"center",
    gap:"10px",
    background:"#fafafa",
    flexDirection:"row",
});
const StyleButtonSong =styled(Button)({
    textTransform:"none",
    border:"1px solid black",

});
const StyleBoxMenu =styled(Box)({
    display:"flex",
    justifyContent:"flex-end",
    flexDirection:"row",
    gap:"10px",
    width:"80%",
});
const BoxButtonMenu=styled(Box)({
    width:"30px",
    height:"30px",
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    border:"1px solid black",
    borderRadius:"5px",
      "&:hover": {
        backgroundColor: "#e0e0e0", // đổi màu nền
        transition: "0.2s",         // hiệu ứng mượt hơn
    },

});
const ButtonDialog = styled(Button)({
    textTransform:"none",
})
const ProFile =({onSongSelect})=>{
    const {user}=useAuth();
    const [songs,setSongs]=useState([]);
    console.log("user profile:",user);
    const [isEditing, setIsEditing] = useState(false); 
    const [avatar, setAvatar] = useState(user?.photoURL);
    // quản lý dialog mở/đóng
    const [openEditDialog,setopenEditDialog]=useState(false);
    // quản lý bài hát chỉnh sửa
    const [currentSong,setCurrentSong]=useState(null);
    // quản lý tiêu đề 
    const [editedTitle,seteditedTitle]=useState("");
    const handleOpenEditDialog=(song)=>{
        setCurrentSong(song);
        seteditedTitle(song.title);
        setopenEditDialog(true);
    }
    // hàm chơi nhạc của user
    const handlePlaySong=(song)=>{
        onSongSelect({
            name:song.title,
            artist:user.displayName,
            img:song.imgageUrl,
            audio:song.url,
        })
    }
    //hàm sự kiện tắt mở dialog 
    const handleCloseEditDialog=()=>{
        setopenEditDialog(false);
        setCurrentSong(null);
    }
    const handOpenEditDialog=(song)=>{
        setCurrentSong(song);
        seteditedTitle(song.title);
        setopenEditDialog(true); 
    }  
    // hàm lưu dữ liệu
    const handleSaveEdit=async()=>{
        if(!currentSong){
            return;
        }
        try{
            const songRef=doc(db,"songs",currentSong.id);
            await setDoc(songRef,{title:editedTitle},{merge:true});
            setSongs((prev)=>prev.map((s)=>s.id===currentSong.id?{...s,title:editedTitle}:s));
            handleCloseEditDialog();
            alert("Cập nhật bài hát thành công!");
        }
        catch(err){
            console.error("Lỗi khi cập bài hát:",err);
            alert("Cập nhật thất bại");
        }
    }
    const handleUploaded =async(url)=>{
        try{
            await updateProfile(user,{photoURL:url});
            const userRef = doc(db,"users",user.uid);
            await setDoc(userRef,{avatar:url},{merge:true});
            setAvatar(url);
            setIsEditing(false);

        }
        catch(error){
            console.error("Lỗi khi cập nhật ảnh đại diện:", error);
        }
    };
    const getPublicIdFromUrl =(url)=>{
        try{
            const parts =url.split("/");
            const fiileName =parts[parts.length-1];
            return fiileName.split(".")[0];
        }
        catch(err){
            console.log("lỗi phân tích url");
            return null;   
        }
    }
    const deleteFormClouddinary=async(url,resource="image")=>{
        const public_id =getPublicIdFromUrl(url);
            try{
                await fetch("http://localhost:5001/api/delete-file",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({
                        public_id,
                        resource_type:resource,
                    })
                });
                return true;
            }
            catch(err){
                console.error("Lỗi xóa CLoundDInary ở server.js :",err);
                return false;
        }
    }
    const handleRemoveSong = async(song)=>{
        try{
            // xóa ảnh trươc
            await deleteFormClouddinary(song.imgageUrl,"image");
            // xóa file mp3
            await deleteFormClouddinary(song.url,"video");
            // xóa ở fire base
            await deleteDoc(doc(db,"songs",song.id));
            // câp nhật UI
            setSongs(prev=>prev.filter(s=>s.id!==song.id));
            alert("đã xóa thành công");

        }
        catch(error){
            console.error("Lỗi khi xóa :",error);
            alert("xóa thất bại");
        }
    }   

    
    useEffect(()=>{
        if(!user||!user.uid){
            return ;
        }
        const loadSongs=async()=>{
            try{
                const q=query(collection(db,"songs"),where("userId","==",user.uid));
                const querySnapshot=await getDocs(q);
                const list = querySnapshot.docs.map((doc)=>({
                    id:doc.id,
                    ...doc.data(),
                }));
                setSongs(list);
                console.log("dãy bài hát",list);
            }
            catch(error){
                console.error("Lỗi khi tải từ database",error);
            }
        };
        loadSongs();
    },[user]);

    if(!user){
         return(
        <StyledBoxProFile>
            <BoxAvatarandMenu>
                <BoxAvatar>
                    <Avatar component="img" src={userblack}></Avatar>
                </BoxAvatar>
                <BoxMenu>
                    <StyleButton onClick={() => setIsEditing(!isEditing)}>Chỉnh sửa</StyleButton>
                    <StyleName>Thanh Nha</StyleName>
                    <StyleBietDanh>@ThanhNha</StyleBietDanh>
                    <BoxOther>
                        <StyleBietDanh>Theo dõi:0</StyleBietDanh>
                        <StyleBietDanh>Đang theo dõi:0</StyleBietDanh>
                        <StyleBietDanh>Số bài hát:0</StyleBietDanh>
                    </BoxOther>
                </BoxMenu>
            </BoxAvatarandMenu>
            <BoxSong>
                {songs.length===0?(
                    <StyleBietDanh>Đang không có bài hát nào</StyleBietDanh>
                ):(
                    songs.map((song)=>(
                        <StyleButtonSong>
                            <StyleBoxMySong key={song.id}>
                            <Avatar component="img" src={song.imgageUrl}></Avatar>
                            {/*<img /*src={song.imgageUrl}src="https://res.cloudinary.com/dsrtezz8s/image/upload/v1764238612/xipvz5wurnbtvjnyz9sv.jpg"  width="60" height="60" style={{borderRadius:"10px"}}/>*/}
                            <StyleBietDanh>{song.title}</StyleBietDanh>
                            </StyleBoxMySong>
                        </StyleButtonSong>
                    ))
                )}
            </BoxSong>
        </StyledBoxProFile>
    )
    }
    return(
        <>
        <StyledBoxProFile>
                   {isEditing ? (
                    <UploadPage onFinish={handleUploaded} />
                   ):(
                    <>
                     <BoxAvatarandMenu>
                        <BoxAvatar>
                            <Avatar component="img" src={avatar||user.photoURL||userblack}></Avatar>
                        </BoxAvatar>
                    <BoxMenu>
                        <StyleButton onClick={() => setIsEditing(!isEditing)}>Chỉnh sửa</StyleButton>
                        <StyleName>{user.displayName}</StyleName>
                        <StyleBietDanh>@{user.email}</StyleBietDanh>
                    <BoxOther>
                        <StyleBietDanh>Theo dõi:0</StyleBietDanh>
                        <StyleBietDanh>Đang theo dõi:0</StyleBietDanh>
                        <StyleBietDanh>Số bài hát:0</StyleBietDanh>
                    </BoxOther>
                   
                    </BoxMenu>
                    </BoxAvatarandMenu>
                    <BoxSong>
                    {songs.length===0?(
                    <StyleBietDanh>Đang không có bài hát nào</StyleBietDanh>
                    ):(
                    songs.map((song)=>(
                        <StyleBoxMySong key={song.id}>
                            <img src={song.imgageUrl||OIP} width="60" height="60" style={{borderRadius:"10px"}}/>
                            <StyleBietDanh>{song.title}</StyleBietDanh>
                            <StyleBoxMenu>
                                <BoxButtonMenu onClick={() => handleOpenEditDialog(song)}>
                                    <Edit  width="24" height="24"></Edit>
                                </BoxButtonMenu>
                                <BoxButtonMenu onClick={() => handleRemoveSong(song)}>
                                    <Remove width="24" height="24"></Remove>
                                </BoxButtonMenu>
                                <BoxButtonMenu onClick={()=>handlePlaySong(song)}>
                                    <Play width="24" height="24"></Play>
                                </BoxButtonMenu>
                            </StyleBoxMenu>
                        </StyleBoxMySong>
                    ))
                    )}
                    </BoxSong>
                    </>
                   )}
        </StyledBoxProFile>
        <Dialog open={openEditDialog} onClose={handleCloseEditDialog}>
            <DialogTitle>
                Chỉnh sửa bài hát
            </DialogTitle>
            <DialogContent>
                <TextField
                    InputLabelProps={{
                        sx:{color:"black"}
                    }}
                    inputProps={{
                        style: { color: "black" }  
                    }}
                    autoFocus
                    margin="dense"
                    label="Tên bài hát"
                    type="text"
                    fullWidth
                    value={editedTitle} 
                    onChange={(e)=>seteditedTitle(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <ButtonDialog onClick={handleCloseEditDialog}>Hủy</ButtonDialog>
                <ButtonDialog onClick={handleSaveEdit}>Lưu</ButtonDialog>
            </DialogActions>

        </Dialog>
        </>
    )
}
export default ProFile;