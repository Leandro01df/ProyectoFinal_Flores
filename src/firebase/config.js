// src/firebase/config.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZ8xkNtzOGS0tygh_E98h_zmrPBvDIkDE",
  authDomain: "proyectofinalflores-1af65.firebaseapp.com",
  projectId: "proyectofinalflores-1af65",
  storageBucket: "proyectofinalflores-1af65.appspot.com", // <-- revisar si tu consola Firebase marca otro
  messagingSenderId: "362510855915",
  appId: "1:362510855915:web:deb84c12bdf89df42118ae",
  measurementId: "G-4LH7EZGEQY"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);