import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  const firebaseConfig = {
  apiKey: "AIzaSyBkrMBH021QLWZOsfV6zf8fNRMt_lNHkoA",
  authDomain: "cs-center-d29c1.firebaseapp.com",
  projectId: "cs-center-d29c1",
  storageBucket: "cs-center-d29c1.firebasestorage.app",
  messagingSenderId: "360567110847",
  appId: "1:360567110847:web:14c3fcc2da11b9d4781a0a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
