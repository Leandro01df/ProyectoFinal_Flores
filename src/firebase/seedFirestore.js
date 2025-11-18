import admin from "firebase-admin";
import { readFileSync } from "fs";

const serviceAccount = JSON.parse(
  readFileSync(new URL("./firebase-service-account.json", import.meta.url))
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// Ejemplo: subir productos
const productos = [
  { nombre: "Laptop ASUS", precio: 1200, categoria: "Computadoras" },
  { nombre: "Laptop HP", precio: 1100, categoria: "Computadoras" },
  { nombre: "Mouse inalámbrico", precio: 45, categoria: "Accesorios" },
  { nombre: "Router Asus", precio: 80, categoria: "Accesorios" },
  { nombre: "Antena Starlink", precio: 100, categoria: "Accesorios" },
];

async function seed() {
  const batch = db.batch();
  productos.forEach((prod) => {
    const ref = db.collection("productos").doc();
    batch.set(ref, prod);
  });
  await batch.commit();
  console.log("✅ Datos cargados correctamente en Firestore");
}

seed().catch(console.error);
