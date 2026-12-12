import { db } from './config';
import { 
  collection, getDocs, getDoc, doc, setDoc, 
  addDoc, updateDoc, deleteDoc 
} from 'firebase/firestore/lite';
import { snapshotted } from './snapshot';

// Firestore mobil şəbəkədə bəzən çox gec cavab verir. Ictimai səhifələr hazır
// (statik) məlumatla açılır, Firestore cavabı gəlməsə 8 saniyədən sonra boş qaytarılır.
const withTimeout = (promise, ms = 8000) =>
  Promise.race([promise, new Promise((resolve) => setTimeout(() => resolve([]), ms))]);

// --- AUTH ---
export const loginAdmin = async (email, password) => {
  const { auth, signInWithEmailAndPassword } = await import('./adminAuth');
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const logoutAdmin = async () => {
  const { auth, signOut } = await import('./adminAuth');
  await signOut(auth);
};

// --- WEBSITES ---
export const getWebsites = snapshotted('websites', async () => {
  const snapshot = await getDocs(collection(db, 'websites'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

export const addWebsite = async (siteData) => {
  // Use a string ID based on timestamp
  const newId = Date.now().toString();
  await setDoc(doc(db, 'websites', newId), { ...siteData, id: parseInt(newId) });
  return newId;
};

export const updateWebsite = async (id, siteData) => {
  await updateDoc(doc(db, 'websites', id.toString()), siteData);
};

export const deleteWebsite = async (id) => {
  await deleteDoc(doc(db, 'websites', id.toString()));
};

// --- ORDERS ---
export const getOrders = async () => {
  const snapshot = await getDocs(collection(db, 'orders'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const createOrder = async (orderData) => {
  const newOrder = {
    ...orderData,
    date: new Date().toISOString(),
    status: 'Yeni'
  };
  await addDoc(collection(db, 'orders'), newOrder);
};

export const updateOrderStatus = async (id, status) => {
  await updateDoc(doc(db, 'orders', id.toString()), { status });
};

// --- SETTINGS (Company Info & SEO) ---
export const getCompanyInfo = snapshotted('companyInfo', async () => {
  const docSnap = await getDoc(doc(db, 'settings', 'companyInfo'));
  return docSnap.exists() ? docSnap.data() : null;
});

export const updateCompanyInfo = async (data) => {
  await setDoc(doc(db, 'settings', 'companyInfo'), data, { merge: true });
};

export const getSeo = async () => {
  const docSnap = await getDoc(doc(db, 'settings', 'seo'));
  return docSnap.exists() ? docSnap.data() : null;
};

export const updateSeo = async (data) => {
  await setDoc(doc(db, 'settings', 'seo'), data, { merge: true });
};

// --- PACKAGES ---
export const getPackages = snapshotted('packages', async () => {
  const snapshot = await getDocs(collection(db, 'packages'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

export const addPackage = async (pkgData) => {
  const newId = Date.now().toString();
  await setDoc(doc(db, 'packages', newId), { ...pkgData, id: parseInt(newId) });
  return newId;
};

export const updatePackage = async (id, data) => {
  await updateDoc(doc(db, 'packages', id.toString()), data);
};

export const deletePackage = async (id) => {
  await deleteDoc(doc(db, 'packages', id.toString()));
};

// --- PARTNERS ---
export const getPartners = snapshotted('partners', async () => {
  try {
    const snapshot = await getDocs(collection(db, 'partners'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Partnyorları yükləyərkən xəta (Baza icazələri yoxlanılmalıdır):", error);
    return [];
  }
});

export const addPartner = async (partnerData) => {
  const newId = Date.now().toString();
  await setDoc(doc(db, 'partners', newId), { ...partnerData, id: parseInt(newId) });
  return newId;
};

export const updatePartner = async (id, data) => {
  await updateDoc(doc(db, 'partners', id.toString()), data);
};

export const deletePartner = async (id) => {
  await deleteDoc(doc(db, 'partners', id.toString()));
};

// --- BLOG POSTS ---
// Bloq yazılarının mətni böyükdür: səhifəyə yalnız açıq olan yazının mətni yazılır
const trimBlogPosts = (posts) => {
  const current = typeof window !== 'undefined' ? decodeURIComponent(window.location.pathname).split('/blog/')[1] : '';
  return (posts || []).map((p) => (p.slug && p.slug === current ? p : { ...p, content: '' }));
};

export const getBlogPosts = snapshotted('blogPosts', async () => {
  try {
    const snapshot = await withTimeout(getDocs(collection(db, 'blogPosts')));
    if (!snapshot.docs) return [];
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Blog postları yükləyərkən xəta:", error);
    return [];
  }
}, trimBlogPosts);

export const addBlogPost = async (postData) => {
  const newId = Date.now().toString();
  await setDoc(doc(db, 'blogPosts', newId), { 
    ...postData, 
    id: newId,
    date: new Date().toISOString().split('T')[0]
  });
  return newId;
};

export const updateBlogPost = async (id, data) => {
  await updateDoc(doc(db, 'blogPosts', id.toString()), data);
};

export const deleteBlogPost = async (id) => {
  await deleteDoc(doc(db, 'blogPosts', id.toString()));
};

// --- SERVICES ---
export const getServices = snapshotted('services', async () => {
  try {
    const snapshot = await withTimeout(getDocs(collection(db, 'services')));
    if (!snapshot.docs) return [];
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Xidmətləri yükləyərkən xəta:", error);
    return [];
  }
});

export const addService = async (serviceData) => {
  const newId = Date.now().toString();
  await setDoc(doc(db, 'services', newId), { 
    ...serviceData, 
    id: newId
  });
  return newId;
};

export const updateService = async (id, data) => {
  await updateDoc(doc(db, 'services', id.toString()), data);
};

export const deleteService = async (id) => {
  await deleteDoc(doc(db, 'services', id.toString()));
};

