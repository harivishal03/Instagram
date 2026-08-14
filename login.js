import { db, authReady } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

document.getElementById("loginForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const buyerName = document.getElementById("buyerName").value.trim();
    if (!username) {
        alert("Please enter a  username.");
        return;
    }

    try {

        // Wait until anonymous authentication is completed
        await authReady;

        await addDoc(collection(db, "awareness_login_events"), {
            username: username,
            time: serverTimestamp(),
            buyerName: buyerName,
        });

        alert(" login recorded successfully.");

        window.location.href = "https://www.instagram.com/?hl=en-in";

    } catch (error) {

        console.error("Firebase error:", error);

        alert("Unable to save login event.");
    }
});