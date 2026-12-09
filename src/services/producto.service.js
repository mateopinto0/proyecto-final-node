import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";



const productosRef= collection(db, 'products');

export const getProducts = async() => {
    const snapshot = await getDocs(productosRef);
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return products;
}

export const getProductById = async (id) => {
    const docRef= doc(db,'products',id) ;
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
    } else {
        throw new Error("Producto no encontrado");
    }
}

export const createProduct = async (product) => {
  const data = typeof product?.toFirestore === "function"
    ? product.toFirestore()
    : { ...product };

  const docRef = await addDoc(productosRef, data);
  return { id: docRef.id, ...data };
};

export const deleteProduct = async (id) => {
    const docRef = doc(db, 'products', id);
    await deleteDoc(docRef);
}