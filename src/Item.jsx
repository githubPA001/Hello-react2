import React from "react";

// export default function Item({ content, name }) {
//   return (
//     <li style={{ padding: 10, borderBottom: "1px solid #add" }}>
//       {content} - <b> {name} </b>
//     </li>
//   );
// }

export default function Item({ item, remove }) {
  return (
    <li
      style={{
        padding: 10,
        borderBottom: "1px solid #ddd",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <span>
        {item.content} - <b> {item.name} </b>
      </span>
      <button onClick={() => remove(item.id)}> Delete</button>
    </li>
  );
}
