// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAix4NhRMqRAwGG67FRbojvJiwPZwMChzQ",
  authDomain: "auth-13-09-2006.firebaseapp.com",
  projectId: "auth-13-09-2006",
  storageBucket: "auth-13-09-2006.firebasestorage.app",
  messagingSenderId: "924815155883",
  appId: "1:924815155883:web:c8e01fcc881ce8cffc4dee",
  measurementId: "G-6RN1029XEG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;