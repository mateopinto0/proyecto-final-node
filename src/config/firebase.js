// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCr_QqHPKLuP4qZ_yjSi1XpeMMh60cuybQ",
  authDomain: "curso-node-298f1.firebaseapp.com",
  projectId: "curso-node-298f1",
  storageBucket: "curso-node-298f1.firebasestorage.app",
  messagingSenderId: "978927160411",
  appId: "1:978927160411:web:bd00345422caf1ba41037e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);