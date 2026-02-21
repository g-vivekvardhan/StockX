// ============================================
// StockX — Firebase Initialization
// ============================================

const firebaseConfig = {
    projectId: "stockx-8cecd",
    appId: "1:1002798800508:web:d57c96af4b1b25036d33f9",
    storageBucket: "stockx-8cecd.firebasestorage.app",
    apiKey: "AIzaSyDABZFAkORwHRpgzs022juzpb9Ba_z10zM",
    authDomain: "stockx-8cecd.firebaseapp.com",
    messagingSenderId: "1002798800508",
    measurementId: "G-EM4GK0DB5M"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
