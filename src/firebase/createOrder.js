export async function createOrder(orderData) {
  try {
    const ordersRef = collection(db, "ordenes");
    const doc = await addDoc(ordersRef, orderData);
    return doc.id;
  } catch (err) {
    console.error("Error en createOrder:", err);
    throw err; 
  }
}
