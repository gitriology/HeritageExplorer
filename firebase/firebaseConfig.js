// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW3fOXun6PXz6kw56kZR_MkbNYBKGCqPg",
  authDomain: "heritageexplorer-94cc2.firebaseapp.com",
  projectId: "heritageexplorer-94cc2",
  storageBucket: "heritageexplorer-94cc2.firebasestorage.app",
  messagingSenderId: "170916748228",
  appId: "1:170916748228:web:57e24372249e3a125aa291",
  measurementId: "G-J486YYBBCE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});