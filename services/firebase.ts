// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEnRZkGBBzgeRfF2Xj0A9qsVaSCnCY6Os",
  authDomain: "semuakerja.firebaseapp.com",
  databaseURL: "https://semuakerja-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "semuakerja",
  storageBucket: "semuakerja.firebasestorage.app",
  messagingSenderId: "852720569852",
  appId: "1:852720569852:web:6d0949a0367f59bef3f679",
  measurementId: "G-WCT84BF91X",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
