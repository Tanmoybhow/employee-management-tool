import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDf0QJSdqIiRXjFMUe2D8YxnOtTZN_5dBc",
  authDomain: "employee-management-tool-9c80f.firebaseapp.com",
  projectId: "employee-management-tool-9c80f",
  storageBucket: "employee-management-tool-9c80f.firebasestorage.app",
  messagingSenderId: "680954021811",
  appId: "1:680954021811:web:fd5d8f2994a74861d92dc6",
  measurementId: "G-JTV45J4DEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);