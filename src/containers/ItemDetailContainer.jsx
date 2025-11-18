import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductos } from "../firebase/getProductos";
import ItemDetail from "../components/ItemDetail"; // ✅ Import corregido

export default function ItemDetailContainer() {
  const { itemid } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const productos = await getProductos();
        const p = productos.find((prod) => prod.id === itemid);
        setProduct(p);
      } catch (err) {
        console.error("Error obteniendo producto:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [itemid]);

  if (loading) return <p>Cargando...</p>;
  if (!product) return <p>Producto no encontrado.</p>;

  return <ItemDetail product={product} />;
}