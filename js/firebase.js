import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import {
    getAuth,
    RecaptchaVerifier,
    signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCn8WDLUg5TgpXMKr_of8LaIMDYsGbhl0o",
  authDomain: "masi-janata-party.firebaseapp.com",
  projectId: "masi-janata-party",
  storageBucket: "masi-janata-party.firebasestorage.app",
  messagingSenderId: "168709799624",
  appId: "1:168709799624:web:9b525b3be3068ce0ef6ffd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

window.recaptchaVerifier = new RecaptchaVerifier(
    auth,
    "recaptcha-container",
    {
        size: "normal",
        callback: (response) => {
            console.log("✅ reCAPTCHA Verified");
        }
    }
);

window.recaptchaVerifier.render();

console.log("✅ Firebase Connected Successfully");

const sendOTPButton = document.getElementById("sendOTP");
sendOTPButton.addEventListener("click", async (e) => {

    e.preventDefault();

    const phoneNumber = document.getElementById("phone").value.trim();

    if (phoneNumber === "") {
        alert("Please enter your mobile number.");
        return;
    }

    try {

        const appVerifier = window.recaptchaVerifier;

        const confirmationResult = await signInWithPhoneNumber(
            auth,
            phoneNumber,
            appVerifier
        );

        window.confirmationResult = confirmationResult;

        alert("✅ OTP has been sent successfully.");

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});
