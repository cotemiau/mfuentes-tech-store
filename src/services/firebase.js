import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';
// Configuración pública del SDK web, no credenciales administrativas.
const env=import.meta.env;
const emulators=env.DEV && env.VITE_FIREBASE_EMULATORS==='true';
const config=emulators ? {apiKey:'demo-key',authDomain:'demo-mfuentes.firebaseapp.com',projectId:'demo-mfuentes',storageBucket:'demo-mfuentes.appspot.com',appId:'demo-app'} : {
 apiKey:env.VITE_FIREBASE_API_KEY || 'AIzaSyBn6QOsHaVjNTUxqjGyPspt19khzGr_n8k',
 authDomain:env.VITE_FIREBASE_AUTH_DOMAIN || 'mfuentes-tech-store.firebaseapp.com',
 projectId:env.VITE_FIREBASE_PROJECT_ID || 'mfuentes-tech-store',
 storageBucket:env.VITE_FIREBASE_STORAGE_BUCKET || 'mfuentes-tech-store.firebasestorage.app',
 messagingSenderId:env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1076747580051',
 appId:env.VITE_FIREBASE_APP_ID || '1:1076747580051:web:354fa046a4c9d045b29366'
};
export const configured=Object.values(config).every(Boolean);
const app=configured?initializeApp(config):null;
export const auth=app?getAuth(app):null;
export const db=app?getFirestore(app):null;
export const storage=app&&(emulators||env.VITE_FIREBASE_STORAGE_ENABLED==='true')?getStorage(app):null;
if(emulators){
 connectAuthEmulator(auth,'http://127.0.0.1:9099');
 connectFirestoreEmulator(db,'127.0.0.1',8080);
 connectStorageEmulator(storage,'127.0.0.1',9199);
}
