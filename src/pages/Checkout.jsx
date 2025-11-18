import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../firebase/createOrder";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);

 const handleBuy = async () => {
  if (cart.length === 0) {
    alert("El carrito está vacío");
    return;
  }

  const orderData = {
    items: cart.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price,
      qty: item.qty
    })),
    total: typeof subtotal === "function" ? subtotal() : subtotal,
    date: new Date().toISOString(),
  };

    try {
      const id = await createOrder(orderData); 
      setOrderId(id);
      clearCart();
    } catch (error) {
      console.error("Error creando la orden:", error);
      alert("Hubo un problema al procesar la compra.");
    }
  };

  if (orderId)
    return (
      <div className="card">
        <h2>¡Compra realizada con éxito!</h2>
        <p>ID de compra: <strong>{orderId}</strong></p>
      </div>
    );

  return (
    <div className="card">
      <h2>Finalizar compra</h2>

      {cart.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}>
              {item.title} — x{item.qty}
            </div>
          ))}

          <h3>Total: ${subtotal}</h3>

          <button className="button" onClick={handleBuy}>
            Confirmar compra
          </button>
        </>
      )}
    </div>
  );
}