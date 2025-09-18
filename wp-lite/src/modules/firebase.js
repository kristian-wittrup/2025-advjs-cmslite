//import { onMounted, ref } from 'vue'
import { initializeApp } from "firebase/app";
import { getFirestore/* , collection, onSnapshot, doc, addDoc, deleteDoc */ } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJ8ETeJaMGL83Tw89m3UaFTU9lU-T8umE",
  authDomain: "inclass-wp-lite-2025.firebaseapp.com",
  projectId: "inclass-wp-lite-2025",
  storageBucket: "inclass-wp-lite-2025.firebasestorage.app",
  messagingSenderId: "1083161701740",
  appId: "1:1083161701740:web:da388acaf234179efad749"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const firebaseApp = app; // added for useAuth.js
export { db }
