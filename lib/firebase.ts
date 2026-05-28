// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDeLU6Y26_vjYd2SsjrA9g1fQQ3bj55meg",
  authDomain: "e-health-15d1d.firebaseapp.com",
  databaseURL: "https://e-health-15d1d-default-rtdb.firebaseio.com",
  projectId: "e-health-15d1d",
  storageBucket: "e-health-15d1d.firebasestorage.app",
  messagingSenderId: "690204530267",
  appId: "1:690204530267:web:7f03ffbf5bc0bc0d5cd17e",
  measurementId: "G-HQKF7PPLYL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);