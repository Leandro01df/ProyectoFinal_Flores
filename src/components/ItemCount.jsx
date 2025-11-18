import React, { useState } from "react";

export default function ItemCount({ stock, initial, onAdd }) {
  const [count, setCount] = useState(initial);

  const add = () => {
    if (count < stock) setCount(count + 1);
  };

  const subtract = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div style={{display:"flex", flexDirection:"column", gap:8}}>
      <div style={{display:"flex", gap:8}}>
        <button onClick={subtract}>-</button>
        <span>{count}</span>
        <button onClick={add}>+</button>
      </div>

      <button
        className="button"
        onClick={() => onAdd(count)}
      >
        Agregar al carrito
      </button>
    </div>
  );
}
