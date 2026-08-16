import { Box } from "@mui/material";

import { useState, useEffect } from "react";

import Form from "../components/Form";
import Item from "../components/Item";

import { useApp } from "../ThemeApp"

export default function Home(){
    
    const { showForm, setGlobalMsg } = useApp();

    // const [ data, setData ] = useState(
    //     [
    //         { id: 3, content: "Interesting", name: "Chris" },
    //         { id: 2, content: "React is fun:", name: "Bob" },
    //         { id: 1, content: "Hello.,world:", name: "Alice" },
    //     ]
    // );
    const [ data, setData ] = useState([]);

    useEffect(()=> {
        const api = import.meta.env.VITE_API;
        fetch(`${api}/content/posts`).then(async res=> {
            setData(await res.json());
        });
    },[]);
    
    // useEffect(() => {
    //     const api = import.meta.env.VITE_API;
    //     const url = `${api}/content/posts`;
    
    //     console.log("VITE_API:", api);
    //     console.log("FETCH URL:", url);
    
    //     fetch(url)
    //         .then(async (res) => {
    //             console.log("STATUS:", res.status);
    //             console.log("CONTENT TYPE:", res.headers.get("content-type"));
    
    //             const text = await res.text();
    
    //             console.log("RESPONSE:", text);
    
    //             if (!res.ok) {
    //                 throw new Error(`HTTP ${res.status}`);
    //             }
    
    //             return JSON.parse(text);
    //         })
    //         .then((data) => {
    //             setData(data);
    //         })
    //         .catch((error) => {
    //             console.error("API ERROR:", error);
    //         });
    // }, []);
    
    const remove = (id) => {
        setData(data.filter(item => item.id !== id));
        setGlobalMsg("An item was deleted!!");
    };

    // const add = (content, name) => {
    //     const id = data[0].id + 1;
    //     setData([{ id, content, name} , ...data]);
    //     setGlobalMsg("An item is added!");
    // };

    const add = (content, name) => {
        const id = Math.max(...data.map((item) => item.id), 0) + 1;
        setData([{ id, content, name }, ...data]);
        setGlobalMsg("An item has been added");
      };
      
    return(
       <Box>
        { showForm && <Form add={add} />}

        {data.map( item => {
            return <Item key={item.id} item={item} remove={remove} />
        }
            
        )}
       </Box>
    );
}