import { useState } from "react";
// import List from "./List.jsx";
import Item from "./components/Item.jsx";
import Form from "./components/Form.jsx";
import Header from "./components/Header.jsx";

import { useApp } from "./ThemeApp.jsx";
import { Box, Container } from "@mui/material";
//import RouteTest from "./routeTest.jsx";

export default function App() {

  const { showForm, setGlobalMsg } = useApp();

  const [data, setData] = useState([
    { id: 1, content: " Hello, world!", name: "Alice" },
    { id: 2, content: "React start :", name: "Bob" },
    { id: 3, content: "Yaycha , interesting", name: "Chris" },
  ]);

  const remove = (id) => {
    setData(data.filter((item) => item.id !== id));
    setGlobalMsg("An item has been removed");
  };

  const add = (content, name) => {
    const id = Math.max(...data.map((item) => item.id), 0) + 1;
    setData([{ id, content, name }, ...data]);
    setGlobalMsg("An item has been added");
  };

  return (
    <>
    <Box>
      <Header />
      <Container 
      maxWidth="sm"
      sx={{ mt: 4}}>
        { showForm && <Form add={add} /> }
        { data.map(item => {
          return <Item key={item.id} item={item} remove={remove} />
        })}
      </Container>
    </Box>

    </>
  );
}

  // const [showForm, setShowForm] = useState(false);

//   return (
//     <div 
//     style={{
//       minHeight: 1500,
//       background: mode === "dark" ? "#111" : "#fff",
//       color: mode === "dark" ? "#fff" : "#000",
//       padding: 20,
//     }}>
//     <div style={{ maxWidth: 600, margin: "20px auto" }}>
//       <h1
//       style={{ display: "flex", 
//         justifyContent: "space-between",
//         alignItems: "center",
//         }}
//       > Yaycha
//       <div>
//     <button onClick={() => setShowForm(!showForm)}
//     style={{
//       width: 32,
//       height: 32,
//       borderRadius: 50,
//       background : showForm ? "#0d6efd" : "#f0f0f0",
//       color: "white",
//       border: "0 none",
//     }} > {showForm ? "x" : "+"}</button>
//     <button onClick={() => setMode(mode === "dark" ? "light" : "dark")}
//     style={{
//       marginLeft: 8,
//       padding: "0 20px",
//       height: 20,
//       borderRadius: 32,
//       border: "0 none",
//       background: mode === "dark" ? "#0d6efd" : "#f0f0f0",
//       color: mode === "dark" ? "white" : "black",
//     }}>
//     {mode === "dark" ? "Light" : "Dark"}
//     </button>
// </div>
//        </h1>
//       {showForm && <Form add={add} />}
//       <List>
//         {data.map((item) => {
//           //return <Item key={item.id} content={item.content} name={item.name} />;
//           return <Item key={item.id} item={item} remove={remove} />;
//         })}
//       </List>
//     </div>
//     </div>
//   );
// }

//   <div
//     style={{
//       maxWidth: 600,
//       margin: "20px auto",
//       display: "flex",
//       flexDirection: "column",
//       gap: 20,
//       justifyContent: "center",
//     }}
//   >
//     <h1> Yaycha </h1>
//     <List>
//       <Item content="Hello" name="Alice" />
//       <Item content="React test :" name="Bob" />
//     </List>
//   </div>
// );

// import { useState } from "react";
// import "./App.css";

// function Item({ content, name }) {
//   return (
//     <li style={{ padding: 10, borderBottom: "1px solid #add" }}>
//       {content} - <b> {name} </b>
//     </li>
//   );
// }
// function List({ children }) {
//   return (
//     <ul
//       style={{
//         listStyle: "none",
//         padding: 0,
//         margin: 0,
//         border: "1px solid #add",
//         borderRadius: 5,
//         backgroundColor: "#def",
//         overflow: "hidden",
//       }}
//     >
//       {children}
//     </ul>
//   );
// }
// export default function App() {
//   return (
//     <div style={{ maxWidth: 600, margin: "200px Auto" }}>
//       <h1> Hello React </h1>
//       <List>
//         <Item content="Hello" name="alice" />
//         <Item content="React test" name="bob" />
//       </List>
//     </div>
//   );
//
