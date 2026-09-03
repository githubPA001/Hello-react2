import React from "react";

import { Box, Card, CardContent, Typography, IconButton } from "@mui/material";
import {
  Alarm as TimeIcon,
  AccountCircle as UserIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { green, teal } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";
import { formatRelative } from "date-fns";

export default function Item({ item, remove, primary,comment }) {
  const navigate = useNavigate();
  return(
    <Card sx={{ mb: 2 }}>
      {primary && <Box sx={{ backgroundColor: teal[500], p: 2 }} />}
      <CardContent onClick={() => {
        if(comment) return false;
        navigate(`/comments/${item.id}`)}}>
        <Box sx={{ 
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          //alignItems: "flex-start",
        }}>
        <Box sx={{ 
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 1,
        }}>
      <TimeIcon fontSize="10" color="success" />
      <Typography 
      variant="caption"
      sx={{ color: green[500] }}>
        {formatRelative(item.created, new Date())}
      </Typography>
        </Box>
        <IconButton 
        size="small"
        onClick={e => 
        {
          e.stopPropagation();
          remove(item.id)
        }} >
          <DeleteIcon fontSize="inherit" />
       </IconButton>
       </Box>
       <Typography sx={{ my: 3}}> {item.content} </Typography>
       <Box 
       sx={{ 
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 1,
       }}>
        <UserIcon 
        fontSize="12"
        color="info" />
        <Typography variant="caption"> {item.user.name} </Typography>
       </Box>
      </CardContent>
    </Card>
  );
}


// export default function Item({ content, name }) {
//   return (
//     <li style={{ padding: 10, borderBottom: "1px solid #add" }}>
//       {content} - <b> {name} </b>
//     </li>
//   );
// }

//   return (
//     <li
//       style={{
//         padding: 10,
//         borderBottom: "1px solid #ddd",
//         display: "flex",
//         flexDirection: "row",
//         justifyContent: "space-between",
//       }}
//     >
//       <span>
//         {item.content} - <b> {item.name} </b>
//       </span>
//       <button onClick={() => remove(item.id)}> Delete</button>
//     </li>
//   );
// }
