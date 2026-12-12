// Firebase Auth yalnız admin səhifələrində lazımdır. Bu fayl yalnız admin
// chunk-larından (AdminLogin, AdminDashboard) yüklənir, ziyarətçilər onu yükləmir.
// Modul yüklənəndə getAuth çağırılır ki, saxlanmış admin sessiyası Firestore
// sorğularından əvvəl bərpa olunsun.
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { app } from './config';

export const auth = getAuth(app);
export { signInWithEmailAndPassword, signOut };
