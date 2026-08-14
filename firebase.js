import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import {
    getAuth,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDOZkVRnSJzb3WKufgFjcMPzerwRGyrCV8",
    authDomain: "login-awareness.firebaseapp.com",
    projectId: "login-awareness",
    storageBucket: "login-awareness.firebasestorage.app",
    messagingSenderId: "304655810267",
    appId: "1:304655810267:web:eb11ee17f5fe6b45ae56fe"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firestore
const db = getFirestore(app);


// Authentication
const auth = getAuth(app);


// Anonymous authentication
const authReady = signInAnonymously(auth)
    .then(() => {
        console.log("Anonymous authentication successful");
    })
    .catch((error) => {
        console.error("Authentication error:", error);
        throw error;
    });


export { db, authReady };