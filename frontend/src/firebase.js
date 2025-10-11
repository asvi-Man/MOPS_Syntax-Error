// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBC1WLy-FCn4NRsP46iwgY8AwxDMV30n-A",
  authDomain: "mops-25.firebaseapp.com",
  projectId: "mops-25",
  storageBucket: "mops-25.firebasestorage.app",
  messagingSenderId: "485143000127",
  appId: "1:485143000127:web:5a400eb110f5884c51748a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);