// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU5QkNHcMv31GSmVDrvvElImcu9OaIMfg",
  authDomain: "email-password-auth-b85cc.firebaseapp.com",
  projectId: "email-password-auth-b85cc",
  storageBucket: "email-password-auth-b85cc.firebasestorage.app",
  messagingSenderId: "258750951237",
  appId: "1:258750951237:web:15d0409a381b403640582c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);