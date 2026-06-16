// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyATww61swte1DdCAKV_UTWeGwD6DVvt52g",
  authDomain: "cartas-tarot.firebaseapp.com",
  projectId: "cartas-tarot",
  storageBucket: "cartas-tarot.firebasestorage.app",
  messagingSenderId: "372103112871",
  appId: "1:372103112871:web:299e45c57292028f6ad382",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
