// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV7U9HCuy4RXwc8xYynL3AMZLJIGE36aU",
  authDomain: "appnoticias-a9066.firebaseapp.com",
  projectId: "appnoticias-a9066",
  storageBucket: "appnoticias-a9066.firebasestorage.app",
  messagingSenderId: "769512695381",
  appId: "1:769512695381:web:8f7b4aee2db655a74616dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };