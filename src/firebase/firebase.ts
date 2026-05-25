import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBuXccTSMpIEzXduFA-DxzDbDpL-WkVt4s",
  authDomain: "new12-289f9.firebaseapp.com",
  projectId: "new12-289f9",
  databaseURL: "https://new12-289f9-default-rtdb.firebaseio.com/",
  storageBucket: "new12-289f9.firebasestorage.app",
  messagingSenderId: "98622807484",
  appId: "1:98622807484:web:25c973b899291422499fb9",
  measurementId: "G-SY3FNMTEKK"
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)
export const realtimeDataBase = getDatabase(app)