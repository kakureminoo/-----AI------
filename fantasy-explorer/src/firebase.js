import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs } from "firebase/firestore";

// ▼ ここにFirebaseコンソールからコピーしたあなたの設定を貼り付けてください
const firebaseConfig = {
  apiKey: "AIzaSyAkmHUutBh7YcS3Fj6Aqf8P_BqeiU21n7U",
  authDomain: "rpg-exploration.firebaseapp.com",
  projectId: "rpg-exploration",
  storageBucket: "rpg-exploration.firebasestorage.app",
  messagingSenderId: "553953765804",
  appId: "1:553953765804:web:d2a7a8770c2fd958017209",
  measurementId: "G-067NQE1HMZ"
};

// Firebaseの初期化
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// 便利な関数をエクスポート
export { auth, db, provider, signInWithPopup, signOut, collection, addDoc, query, orderBy, limit, getDocs };