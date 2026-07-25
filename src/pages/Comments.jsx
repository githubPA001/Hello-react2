import { Box, Button, TextField } from "@mui/material";
import Item from "../components/Item";

export default function Comments() {
  return (
    <Box>
      <Item primary
      key={1}
      item={{ 
        id: 1,
        content: "Alice post1",
        name: "Alice",
      }} 
      remove={() => {}} />
      <Item key={2}
      item={{
        id: 2,
        content: "Bob post1",
        name: "Bob",
      }}
      remove={() => {}} />
      <Item key={3}
      item={{
        id: 3,
        content: "Charlie post1",
        name: "Charlie",
      }}
      remove={() => {}} />
    
    <form>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 3, mb: 3 }}>
            <TextField multiline placeholder="Your comment" />
            <Button type="submit" variant="contained" color="primary"> Reply</Button>
        </Box>
    </form>
    </Box>
  );
}