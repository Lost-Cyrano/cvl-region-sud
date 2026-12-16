// config.js
// Configuration Firebase pour le projet "cvl-region-sud"
// Ce fichier exporte l'objet de configuration ainsi que les instances
// Auth et Firestore prêtes à l'emploi.

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

// Ta configuration Firebase (copiée depuis la console)
export const firebaseConfig = {
  apiKey: "AIzaSyBSVNxbeS0STZBDjR5XpLJHOaYZg-xk4c8",
  authDomain: "cvl-region-sud.firebaseapp.com",
  projectId: "cvl-region-sud",
  storageBucket: "cvl-region-sud.firebasestorage.app",
  messagingSenderId: "497498240402",
  appId: "1:497498240402:web:c033ff60c8527da31cbd4b",
  measurementId: "G-8VEGFZKQ2E"
};

// Initialisation de l'application Firebase
const app = initializeApp(firebaseConfig);

// Instances exportées, prêtes à être utilisées dans les autres fichiers
export const auth = getAuth(app);
export const db = getFirestore(app);

// Analytics (optionnel, mais initialisé ici comme dans la console)
export const analytics = getAnalytics(app);
