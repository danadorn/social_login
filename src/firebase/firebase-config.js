// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCoENJAFDctFZexR6g3XyAOsw35sbI5Sxk",
  authDomain: "social-login-1275e.firebaseapp.com",
  projectId: "social-login-1275e",
  storageBucket: "social-login-1275e.firebasestorage.app",
  messagingSenderId: "445748830975",
  appId: "1:445748830975:web:5487ceb331dbb0834722ca",
  measurementId: "G-MGG3JRQ4XN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the app if needed
export default app;