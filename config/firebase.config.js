import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import dotenv from 'dotenv';

dotenv.config();

const adminApp = initializeApp({
    credential: applicationDefault(), 
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com` 
});

export const db = getFirestore(adminApp);