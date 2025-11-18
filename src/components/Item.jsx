import React from "react";
import { Link } from "react-router-dom";

export default function Item({ item }) {
  if (!item) return null;  // ← Esto evita el error

  return (
    <div className="card">
      <h3>{item.nombre}</h3>
      <p>{item.descripcion}</p>
      <strong>${item.precio}</strong>

      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  );
}