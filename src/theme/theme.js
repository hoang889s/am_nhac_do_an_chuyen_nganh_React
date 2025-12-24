import {createTheme} from '@mui/material/styles';
const theme = createTheme(
    {
        typography:{
             fontFamily: `'Sofia', cursive`,
        },
        palette:{
            primary:{
                main:"#0b0e17",
                light:"#181b24",
            },
            text:{
                primary:"#fff",
            },
        },
    }
);
export default theme;