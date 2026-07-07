import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyC9vi6HIftn7L3rpTc0dK5cyC7598IdaBw",
  authDomain: "examprep-ng-2.firebaseapp.com",
  databaseURL: "https://examprep-ng-2-default-rtdb.firebaseio.com",
  projectId: "examprep-ng-2",
  storageBucket: "examprep-ng-2.firebasestorage.app",
  messagingSenderId: "462086724891",
  appId: "1:462086724891:web:53064f94f15ae34ffc47be"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;