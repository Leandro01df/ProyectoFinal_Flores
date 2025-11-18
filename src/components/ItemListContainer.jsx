import React, { useEffect, useState } from 'react';
import ItemList from "./ItemList";
import { getProductos } from '../firebase/getProductos';

export default function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductos()
      .then((data) => {
        setItems(data);
      })
      .catch((error) => console.error("Error al obtener productos:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando productos...</p>;

  return (
    <section style={{ padding: "2rem" }}>
      <h2>Catálogo de productos</h2>
      <ItemList items={items} />
    </section>
  );
}
