import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBUGUueS1dr7nOdO4VBYFhDRucrk2w21Ss",
  authDomain: "growtrees-af1d2.firebaseapp.com",
  databaseURL: "https://growtrees-af1d2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "growtrees-af1d2",
  storageBucket: "growtrees-af1d2.firebasestorage.app",
  messagingSenderId: "118538500989",
  appId: "1:118538500989:web:0c4c51b556bd1d8aa36a14",
};

export const firebaseReady = Object.values(firebaseConfig).every(Boolean);

const app = firebaseReady ? initializeApp(firebaseConfig) : null;

export const db = app ? getDatabase(app) : null;
