import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBokKHZeXfF6F9NH_2ENcQcpQOjGi4Ngvs",
  authDomain: "rebranding-19654.firebaseapp.com",
  projectId: "rebranding-19654",
  storageBucket: "rebranding-19654.firebasestorage.app",
  messagingSenderId: "935249569037",
  appId: "1:935249569037:web:7351376e2c2a08059ffc44",
  measurementId: "G-JY57ZWD069"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Guard analytics initialization for environments where it's not supported (e.g., SSR, some browsers)
let analyticsInstance;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analyticsInstance = getAnalytics(app);
      }
    })
    .catch(() => {
      // no-op: analytics not critical
    });
}

export const analytics = analyticsInstance;
