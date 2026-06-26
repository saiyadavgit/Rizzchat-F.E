// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAl6R4IWOccI2gRAhG8qVdNxuDEAS3uvzA",
  authDomain: "auth-0211.firebaseapp.com",
  projectId: "auth-0211",
  storageBucket: "auth-0211.firebasestorage.app",
  messagingSenderId: "27114738615",
  appId: "1:27114738615:web:f2356f770576de34b3ce32",
  measurementId: "G-HHYP5NJP67"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); 
  
 
export default app;