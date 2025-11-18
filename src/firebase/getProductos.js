import { collection, getDocs } from "firebase/firestore";
import { db } from "./config.js";

export async function getProductos() {
  console.log("Intentando obtener productos desde Firestore...");
  const querySnapshot = await getDocs(collection(db, "productos"));
  const productos = [];
  querySnapshot.forEach((doc) => {
    console.log("📦 Producto encontrado:", doc.id, doc.data());
    productos.push({ id: doc.id, ...doc.data() });
  });
  return productos;
}