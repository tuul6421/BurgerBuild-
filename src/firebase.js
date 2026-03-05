import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, get, child } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCF5z2axbEj1sSdS7r7vlsinvMqrEYIlC4",
  authDomain: "burgerbuild.firebaseapp.com",
  databaseURL: "https://burgerbuild-default-rtdb.firebaseio.com",
  projectId: "burgerbuild",
  storageBucket: "burgerbuild.firebasestorage.app",
  messagingSenderId: "908959060204",
  appId: "1:908959060204:web:3c7d699bb248b738e695c9",
  measurementId: "G-FEDK013FRW",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, get, child };
