import React from "react";

const tst2 = () => {
  return <div>tst2</div>;
  const apiUrl = "https://jsonplaceholder.typicode.com/todos/1";

  async function loadData() {
    const response = await fetch(apiUrl);
    const data = await response.json();
  }
};

export default tst2;

/*

app.get("/users/:id", (req,res) => {
   const { id } = req.params;

   res.json({ user : `User ${id}`});
});

*/
//  /profile/:id

import { useParams } from "react-router-dom";

const { id } = useParams();

<h1> Profile {id}</h1>