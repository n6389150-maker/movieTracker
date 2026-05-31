import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDS700_qFHubNuPF8l2IInbNTO-GbLDLTE',
  authDomain: 'movie-tracker-exam.firebaseapp.com',
  projectId: 'movie-tracker-exam',
  storageBucket: 'movie-tracker-exam.firebasestorage.app',
  messagingSenderId: '784798804408',
  appId: '1:784798804408:web:25551028acb4ec27e2874d',
  measurementId: 'G-6BN6W3268D',
}

const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
const auth = getAuth(app)
const db = getFirestore(app)

export { app, analytics, firebaseConfig, auth, db }
