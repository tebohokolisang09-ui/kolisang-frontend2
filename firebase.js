// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAkS4lg5faHWJxxm2gYR1XhZSPiUmm89Bs",
  authDomain: "wisky-bc4bc.firebaseapp.com",
  projectId: "wisky-bc4bc",
  storageBucket: "wisky-bc4bc.appspot.com",
  messagingSenderId: "550709447277",
  appId: "1:550709447277:web:198decdcfbe25433914d64"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // <-- make sure to export auth
export default app;
