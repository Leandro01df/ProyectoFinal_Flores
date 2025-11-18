import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeItem, clearCart, subtotal } = useCart();

  if (cart.length === 0)
    return (
      <div className="card">
        <h2>Tu carrito está vacío</h2>
        <Link to="/" className="button">Volver a comprar</Link>
      </div>
    );

  return (
    <div className="card">
      <h2>Carrito</h2>

      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: 12 }}>
          <strong>{item.title}</strong> — x{item.qty}  
          <button 
            onClick={() => removeItem(item.id)} 
            style={{ marginLeft: 8 }}
          >
            Quitar
          </button>
        </div>
      ))}

      <h3>Total: ${subtotal}</h3>

      <button className="button" onClick={clearCart}>
        Vaciar carrito
      </button>

      <Link to="/checkout" className="button" style={{ marginLeft: 8 }}>
        Finalizar compra
      </Link>
    </div>
  );
}