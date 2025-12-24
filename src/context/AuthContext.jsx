import { createContext, useState, useContext,useEffect } from "react";
import {getAuth, onAuthStateChanged} from "firebase/auth";
import "../../firebase";
const AuthContext =createContext(null);
export const AuthProvider =({children})=>{
    const [user,setUser]=useState(null);
    const auth=getAuth();
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
        });
        return ()=>unsubscribe();
        },[auth]);
    return (
        <AuthContext.Provider value={{user,setUser}}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth =()=>useContext(AuthContext);