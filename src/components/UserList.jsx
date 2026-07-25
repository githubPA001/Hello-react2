import { 
    Box, Typography, 
    List, ListItem, ListItemText, ListItemAvatar, Avatar
 } from "@mui/material";

 export default function UserList({ title }) {
    return(
        <Box>
            <Typography variant="h6" sx={{ mb: 2}}>{title}</Typography>
            <List>
                <ListItem>
                    <ListItemAvatar> 
                        <Avatar src="https://via.placeholder.com/150" />
                    </ListItemAvatar>
                    <ListItemText primary="John Doe" secondary="john.doe@example.com" />
                </ListItem>
            </List>
        </Box>
    );
}