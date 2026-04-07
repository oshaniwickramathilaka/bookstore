// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDT5QNSZKWIOCI-wGBVGS5OyIihNN3ZBME",
  authDomain: "mern-bookstore-6c4ca.firebaseapp.com",
  projectId: "mern-bookstore-6c4ca",
  storageBucket: "mern-bookstore-6c4ca.appspot.com",
  messagingSenderId: "1043166894888",
  appId: "1:1043166894888:web:e426bdb5eacb446ab7ce1d",
  measurementId: "G-W8GYFGQR07"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;