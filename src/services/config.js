// src/services/config.js
import { collection, addDoc, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config.js";


// 🧾 Crear una orden en Firestore
export async function createOrder(order) {
  try {
    const docRef = await addDoc(collection(db, "orders"), order);
    console.log("Orden creada con ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear la orden:", error);
    throw error;
  }
}


// 🔍 Obtener un producto por ID
export async function getProductById(productId) {
  try {
    const productRef = doc(db, "productos", productId);
    const productSnap = await getDoc(productRef);

    if (productSnap.exists()) {
      console.log("✅ Producto encontrado:", productSnap.data());
      return { id: productSnap.id, ...productSnap.data() };
    } else {
      console.warn("⚠️ No se encontró el producto con ID:", productId);
      return null;
    }
  } catch (error) {
    console.error("❌ Error al obtener el producto:", error);
    throw error;
  }
}
