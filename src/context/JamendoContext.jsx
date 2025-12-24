import React,{createContext,useContext,useEffect,useMemo,useState,useRef} from "react";
import jamendo from "../api/jamendo";
const JamendoContext = createContext({});
export function JamendoProvider({children}){
    const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID;
    const limit =12;
    const [songsByGenre,setSongsByGenre]=useState({});
    const [loadingsonggenre,setLoadingsonggenre]=useState(false);

    const [searchResults,setSearchResults]=useState([]);
    const [loadingSearch,setLoadingSearch]=useState(false);
    const [error,setError]=useState(null);

    const [ablums,setAblums]=useState([]);
    const [loadingAblums,setLoadingAblums]=useState(false);

    const cacthRef=useRef({
        genres:{},
        search:{},
        ablums:{},
    })

    async function loadgenre(genres=["pop","rock"],limit){
        if(!CLIENT_ID) {
            throw new Error("lỗi thiếu client id jamendo hoặc bị sai");
        }
        setLoadingsonggenre (true);
        setError(null);
        try{
            const toFetch = genres.filter((g)=>!(cacthRef.current.genres[`${g}-${limit}`]));
            if(toFetch.length===0){
                const out={};
                genres.forEach((g)=>(out[g]=cacthRef.current.genres[`${g}-${limit}`]||[]));
                setSongsByGenre(out);
                setLoadingsonggenre(true);
                return out;
            }
            const fetched = await jamendo.ham_goi_nhieu_bai_hat(CLIENT_ID,toFetch,limit);
            Object.entries(fetched).forEach(([g,arr])=>{
                cacthRef.current.genres[`${g}-${limit}`]=arr;
            });
            const out={};
            genres.forEach((g)=>(out[g]=cacthRef.current.genres[`${g}-${limit}`]||[]));
            setSongsByGenre(out);
            setLoadingsonggenre(false);
            return out;
        }
        catch(err){
            setError(err.message || String(err));
            setLoadingsonggenre(false);
            throw err;
        }
    }
    
    async function  searchTracks(q,limit=12,page=1,signal){
        if(!CLIENT_ID){
            throw new Error("lỗi client id")
        }
        setLoadingSearch(true);
        setError(null);
        const key =`${q}-${limit}-${page}`;
        if(cacthRef.current.search[key]){
            setSearchResults(cacthRef.current.search[key]);
            setLoadingSearch(false);
            return cacthRef.current.search[key];
        }
        try{
            const result = await jamendo.tim_kiem(CLIENT_ID,q,limit,page,signal);
            cacthRef.current.search[key]=result;
            setSearchResults(result);
            setLoadingSearch(false);
            return result;
        }
        catch (err){
            if(err.name==="AbortError"){
                setLoadingSearch(false);
                return [];
            }
            setError(err.message || String(err));
            setLoadingSearch(false);
            throw err;
        }
    }
    //phần của ablum 
    async function loadAlbums(genres = [], limit = 8){
        if(!CLIENT_ID){
            throw new Error("lỗi client id")
        }
        const key = `albums-${genres.join(",")}-${limit}`;
        setLoadingAblums(true);
        if(cacthRef.current.ablums[key]){
            setAblums(cacthRef.current.ablums[key]);
            setLoadingAblums(false);
            return cacthRef.current.ablums[key];
        } 
        try{
            const res = await jamendo.ham_goi_nhieu_ablum(CLIENT_ID,genres,limit);
            cacthRef.current.ablums[key]=res;
            setAblums(res);
            setLoadingAblums(false);
            return res;
        }
        catch(err){
            setError(err.message || String(err));
            setLoadingAblums(false);
            throw err;
        }   
    }
    async function loadTracks(albumId,limit=50){
        if(!CLIENT_ID){
            throw new Error("Lỗi client id");
        }
        try{
            const res=await jamendo.lay_track_theo_album(CLIENT_ID,albumId,limit);
            return res ||[];
        }
        catch(error){
            setError(error.message||string(error));
            throw error;
        }
    }

    const value =useMemo(
        ()=>({
            songsByGenre,
            loadingsonggenre,
            loadgenre,
            searchResults,
            loadingSearch,
            error,
            searchTracks,
            cache:cacthRef.current,

            ablums,
            loadingAblums,
            loadAlbums,

            loadTracks,
        }),[songsByGenre,loadingsonggenre,searchResults,loadingSearch,error]
    )
    return <JamendoContext.Provider value={value}>{children}</JamendoContext.Provider>;
}
export function useJamendo() {
  return useContext(JamendoContext);
}
// bữa sau hãy tạo songcard dành cho libarypage
