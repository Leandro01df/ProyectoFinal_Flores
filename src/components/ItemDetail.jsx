import React, { useState, useContext } from 'react';
import ItemCount from './ItemCount';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';
import placeholder from '../assets/placeholder.png';

export default function ItemDetail({ product }) {
  const [added, setAdded] = useState(false);
  const { addItem } = useContext(CartContext);

  const onAdd = (qty) => {
    addItem(product, qty);
    setAdded(true);
  };

  if (!product) return <p>Producto no encontrado.</p>;

  return (
    <div className="card" style={{ display: 'flex', gap: 16 }}>
      <img
        src={product.image || placeholder}
        alt={product.nombre}
        width="260"
        height="180"
        style={{ objectFit: 'cover' }}
      />

      <div style={{ flex: 1 }}>
        <h2>{product.nombre}</h2>
        <p>{product.descripcion}</p>
        <p><strong>Precio:</strong> ${product.precio}</p>

        <p><strong>Stock:</strong> {product.stock ?? 10}</p>

        {!added ? (
          <ItemCount
            stock={product.stock ?? 10}
            initial={1}
            onAdd={onAdd}
          />
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/cart" className="button">
              Ir al carrito
            </Link>
            <Link to="/" className="button" style={{ background: '#6c757d' }}>
              Seguir comprando
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}