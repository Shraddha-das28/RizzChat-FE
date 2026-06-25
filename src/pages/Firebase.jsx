

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAI3Eso3-g1UuhUEJ4o9oH7huMSxZ4ZnKc",
  authDomain: "auth-28-355ad.firebaseapp.com",
  projectId: "auth-28-355ad",
  storageBucket: "auth-28-355ad.firebasestorage.app",
  messagingSenderId: "246169569805",
  appId: "1:246169569805:web:ff1baace556922cccf6344",
  measurementId: "G-BBGDTHDFF4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;