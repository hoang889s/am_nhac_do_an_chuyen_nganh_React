import { Box,Button,Typography } from "@mui/material";
import NextPage from "./navcontrols/NextPage";
import PrevPage from "./navcontrols/PrevPage";
import UserPage from "./navcontrols/UserPage";
import SettingPage from "./navcontrols/Settingpage";
import SearchPage from "./navcontrols/SearchPage";
import NameUserPage from "./navcontrols/NameUserPage";



const Header = () =>{
    const nameuser="Thanh Nha"
    return(
        <Box sx={{bgcolor:"primary.main",display:"flex",justifyContent:"space-between",padding:"5px",}}>
            <Box sx={{bgcolor:"primary.main",display:"flex",flexDirection:"row",}}>
                <PrevPage/>
                <NextPage/>
                <SearchPage/>
            </Box>
            <Box sx={{bgcolor:"primary.main",display:"flex",flexDirection:"row",}}>
                <NameUserPage nameuser={nameuser}/>
                <UserPage/>
                <SettingPage/>
            </Box>
        </Box>
    );
};
export default Header;