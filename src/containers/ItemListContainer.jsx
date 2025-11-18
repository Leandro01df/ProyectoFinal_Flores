// src/containers/ItemListContainer.jsx
import React, { useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { getProductos } from '../firebase/getProductos';

export default function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getProductos()
      .then(prods => {
        if (mounted) setItems(prods);
      })
      .catch(err => {
        console.error("Error al obtener productos:", err);
        if (mounted) setError(err.message || "Error al obtener productos");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return <ItemList items={items} />;
}