import { Alert, Box, Button, TextField, Typography } from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useApp } from "../ThemeApp";

export default function Login(){
 
    const navigate = useNavigate();
    const { setAuth } = useApp();

    return(
       <Box>
        <Typography variant="h3"> Login</Typography>
        <Alert severity="warning" sx={{ mt : 2 }}> All fileds require!</Alert>
        <form onSubmit={e => {
            e.preventDefault();
            setAuth(true);
            navigate("/");
        }}>
            <Box sx= {{ display: "flex", flexDirection: "column", gap:1, mt: 2 }}>
                <TextField placeholder="username" fullWidth />
                <TextField placeholder="password" type="password" fullWidth />
                <Button type="submit" variant="contained" fullWidth>
                Login
                </Button>
            </Box>
        </form>
       </Box>
    );
}