import { createContext, useContext, useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { app, db } from '../firebase/config'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const auth = getAuth(app)

  useEffect(() => {
    const ensureUserRecord = async (currentUser) => {
      if (!currentUser) return
      try {
        await setDoc(
          doc(db, 'users', currentUser.uid),
          {
            email: currentUser.email,
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        )
      } catch (error) {
        console.error('Unable to create user record:', error)
      }
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser)
      if (currentUser) {
        await ensureUserRecord(currentUser)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [auth])

  const login = async (email, password) => {
    setLoading(true)
    const result = await signInWithEmailAndPassword(auth, email, password)
    await setDoc(
      doc(db, 'users', result.user.uid),
      {
        email: result.user.email,
        lastLogin: serverTimestamp(),
      },
      { merge: true },
    )
    setUser(result.user)
    setLoading(false)
    return result.user
  }

  const register = async (email, password) => {
    setLoading(true)
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(
      doc(db, 'users', result.user.uid),
      {
        email: result.user.email,
        createdAt: serverTimestamp(),
      },
      { merge: true },
    )
    setUser(result.user)
    setLoading(false)
    return result.user
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}
