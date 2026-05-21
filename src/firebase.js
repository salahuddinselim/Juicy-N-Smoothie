import { initializeApp } from 'firebase/app'
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const hasFirebaseConfig = () => {
  return !!(firebaseConfig.apiKey && firebaseConfig.projectId)
}

let app = null
let db = null
let auth = null

if (hasFirebaseConfig()) {
  app = initializeApp(firebaseConfig)
  db = getFirestore(app)
  auth = getAuth(app)
}

export { auth }

const DOC_PATH = 'siteData/main'

export async function fetchSiteData() {
  if (!db) return null
  try {
    const snap = await getDoc(doc(db, 'siteData', 'main'))
    if (snap.exists()) return snap.data()
    return null
  } catch {
    return null
  }
}

export async function saveSiteData(data) {
  if (!db) return false
  try {
    await setDoc(doc(db, DOC_PATH), data)
    return true
  } catch {
    return false
  }
}

export async function loginAdmin(email, password) {
  if (!auth) return { success: false, error: 'Firebase not configured' }
  try {
    await signInWithEmailAndPassword(auth, email, password)
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export function logoutAdmin() {
  if (!auth) return
  signOut(auth)
}

export function onAuthChange(callback) {
  if (!auth) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}

export { hasFirebaseConfig }
