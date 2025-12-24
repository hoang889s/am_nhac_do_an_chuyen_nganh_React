import {useState} from "react";
import {Button,styled} from "@mui/material";
const ListPage = () =>{
    const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);
    const askGroq = async()=>{
        if(!prompt.trim()){
            return alert("bạn chưa nhập gì hết");
        }
        setLoading(true);
        setReply("");
        try{
            const res =await fetch("http://localhost:5001/api/groq/chat",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({prompt}),
            });
            const data = await res.json();
            setReply(data.reply);
        }
        catch(err){
             setReply(" Lỗi kết nối đến server Groq!");
        }
        setLoading(false);
    }
    return(
        <div style={{maxWidth:"700px",margin:"0 auto",padding:"20px"}}>
            <h2 style={{color:"white",marginBottom:"10px"}}>Gợi ý âm nhạc (Groq AI)</h2>
            <textarea   rows={4} 
                        value={prompt} 
                        placeholder="Bạn hãy hỏi" 
                        onChange={(e)=>setPrompt(e.target.value)}
                        style={{
                            width:"100%",
                            padding:"10px",
                            borderRadius:"8px",
                            boder:"1px solid #ccc",
                            marginBottom:"10px",
                            color:"black",
                            backgroundColor:"white",
                        }}/>
            <button
                onClick={askGroq}
                disabled={loading}
                style={{
                    background: loading ? "#999" : "#fff",
                    color: "black",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: loading ? "not-allowed" : "pointer"
                }}
                >
                {loading ? "Đang gửi..." : "Hỏi AI"}   
            </button>
            {reply &&(
                <div style={{
                        marginTop: "20px",
                        padding: "15px",
                        background: "#f5f5f5",
                        borderRadius: "8px",
                        whiteSpace: "pre-line"
                }}>
                    <strong>Phản hồi từ Groq:</strong>
                    <p>{reply}</p>
                </div>
            )}
        </div>
    )
}
export default ListPage;
// hãy tiếp viết tiếp listpage