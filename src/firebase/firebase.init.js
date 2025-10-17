// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEt1Y1zDO0Ha_BatafVksSbpKy2UE_0oA",
  authDomain: "simple-firebase-auth-b8d7f.firebaseapp.com",
  projectId: "simple-firebase-auth-b8d7f",
  storageBucket: "simple-firebase-auth-b8d7f.firebasestorage.app",
  messagingSenderId: "506715572035",
  appId: "1:506715572035:web:cb3c426c82d4c0df32d1f6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
