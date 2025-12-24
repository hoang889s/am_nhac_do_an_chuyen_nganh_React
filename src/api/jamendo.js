import { data } from "react-router-dom";

const BASE = "https://api.jamendo.com/v3.0";
// hmaf xây dựng url
function buildUrl(path,params={}){
    // tạo một biến kiểu url 
    const url = new URL(`${BASE}${path}`);
    // duyệt qua một object
    Object.entries(params).forEach(([k,v])=>{
        // kiểm tra đảm bảo v khác rỗng,không underfine,không null
        if(v!==null && v!==undefined && v!==""){
            // đưa lên thanh url ví dụ nó sẽ có dạng ?client_id=123&limit=20&tag=rock pop
            url.searchParams.set(k,v);
        }
    });
    // trả về object đổi về String
    return url.toString();
};
// hàm fecth url và có thể sử dụng mọt tín hiệu để tùy chỉnh
async function fecthJson(url,signal){
    // kahi báo request có thể gửi tín hiệu
    const res = await fetch(url,{signal});
    // nếu không ok trả lỗi
    if(!res.ok){
        const text = await res.text();
        throw new Error(`lỗi lúc gọi HTTP ${res.status}:${text}`);
    }
    // đúng thì đổi sang json
    const json = await res.json();
    return json;
}
//hàm gọi một track đơn 
export async function ham_goi_mot_loai_bai_hat(clientid,genre,limit=12,page=1,signal){
    // gọi hàm buildurl truyền được hết tất cả các tham số
    const url = buildUrl("/tracks/",{
        client_id:clientid,
        tags:genre,
        limit,
        offset:(page-1)*limit,
        format:"json",
    });
    const data=await fecthJson(url,signal);
    return data.results || [];
}
// hàm gọi nhiều bài hát bằng 
export async function ham_goi_nhieu_bai_hat (clientid,genre =[],limit=12,signalFactory){
    //tạo một promise để gọi tất cả các dự liệu
    const promoise =genre.map((g)=>{
        const controller = signalFactory ? signalFactory() :null;
        const signal = controller ? controller.signal :undefined;
        return ham_goi_mot_loai_bai_hat(clientid,g,limit,signal).then((res)=>({genre:g,data:res}))
    });
    // gọi tất cả trong tạng thái chờ đại và phân ra từng loại 
    const results = await Promise.all(promoise);
    const out ={};
    results.forEach((r)=>(out[r.genre]=r.data));
    return out;
}
//hàm seacrh jamendo bằng query
export async function tim_kiem(clientid,q,limit=12,page=1,signal){
    const url =buildUrl("/tracks/",{
        client_id:clientid,
        q,
        limit,
        offset:(page-1)*limit,
        format:"json",
    });
    const data=await fecthJson(url,signal);
    return data.results||[];    
}
// hàm một loại ablum theo genre
export async function ham_goi_mot_loai_ablum(clientid,genre,limit=12,page=1,signal){
    const url = buildUrl("/albums/",{
        client_id:clientid,
        tags:genre,
        limit,
        offset:(page-1)*limit,
        format:"json",
        imageSize:300,
    });
    const data=await fecthJson(url,signal);
    console.log("Dữ liệu nhận về:", data);
    return data.results||[];
}
// hàm lấy tracks theo album
export async function lay_track_theo_album(clientid,albumId,limit=50){
    const url = buildUrl("/tracks/",{
        client_id:clientid,
        album_id:albumId,
        limit,
        format:"json",
        audioformat:"mp31",
    });
    const data=await fecthJson(url);
    return data.results;
}
// hàm gọi nhiều loại ablum theo genre
export async function ham_goi_nhieu_ablum(clientid,genre=[],limit=12,signalFactory){
    const promise=genre.map((g)=>{
        const controller=signalFactory?signalFactory():null;
        const signal=controller?controller.signal:undefined;
        return ham_goi_mot_loai_ablum(clientid,g,limit,signal).then((res)=>({genre:g,data:res}));
    });
    const results=await Promise.all(promise);
    const out={};
    results.forEach((r)=>(out[r.genre]=r.data));
    return out;
}
//hàm gọi một nghệ sĩ
export async function ham_goi_mot_nghe_si(clientid,genre,limit=12,page=1,signal){
    const url=buildUrl("/artists",{
        client_id:clientid,
        tags:genre,
        limit,
        offset:(page-1)*limit,
        format:"json",
        imageSize:300,
    });
    const data=await fecthJson(url,signal);
    return data.results||[];
}
// hàm tìm kiếm nghệ sĩ
export async function tim_kiem_nghe_si (clientid,q,limit=12,page=1,signal){
    const url=buildUrl("/artists/",{
        client_id:clientid,
        namesearch:q,
        limit,
        offset:(page-1)*limit,
        format:"json",
        imageSize:300,
    });
    const data=await fecthJson(url,signal);
    return data.results||[];
}
// hàm gọi theo nhiều loại nghệ sĩ
export async function ham_goi_nhieu_nghe_si (clientid,genre=[],limit=12,signalFactory){
    const promises = genre.map((g)=>{
        const controller=signalFactory?signalFactory():null;
        const signal=controller?controller.signal:undefined;
        return ham_goi_mot_nghe_si(clientid,g,limit,1,signal).then((res)=>({genre:g,data:res}));
    });
    const results=await Promise.all(promises);
    const out={};
    results.forEach((r)=>(out[r.genre]=r.data));
    return out;
}
export default {
    ham_goi_mot_loai_bai_hat,
    ham_goi_nhieu_bai_hat,
    tim_kiem,
    ham_goi_mot_loai_ablum,
    ham_goi_nhieu_ablum,
    ham_goi_mot_nghe_si,
    ham_goi_nhieu_nghe_si,
    tim_kiem_nghe_si,
    lay_track_theo_album,
}