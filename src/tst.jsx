import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function tst() {
  const [state, setState] = useState("lightgreen");

  return (
    <>
      <div>tst</div>
      <div
        style={{
          width: 300,
          height: 300,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          backgroundColor: state,
        }}
      >
        <button onClick={() => setState("blue")}>Blue</button>
        <button onClick={() => setState("Green")}> green </button>
        <button onClick={() => setState("cyan")}> Cyan </button>
      </div>
    </>
  );
}

export default tst;

//npm i prisma
//npx prisma init --datasource-provider sqlite

//npx prisma migrate dev --name=init

// npx prisma studio