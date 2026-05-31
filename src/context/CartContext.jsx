import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getFirestore, doc, getDoc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { app } from '../firebase/config'
import { useAuth } from './AuthContext'

const CartContext = createContext()
const CART_STORAGE_KEY = 'movieTrackerCart'
const db = getFirestore(app)

const cartDocRef = (uid) => doc(db, 'users', uid)

const loadCartFromStorage = () => {
  if (typeof window === 'undefined') return []
  const raw = window.localStorage.getItem(CART_STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

const saveCartToStorage = (items) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }
}

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCart = async () => {
      setLoading(true)
      try {
        if (user?.uid) {
          const snapshot = await getDoc(cartDocRef(user.uid))
          const items = snapshot.exists() ? snapshot.data().cart ?? [] : []
          setCartItems(items)
          saveCartToStorage(items)
        } else {
          setCartItems(loadCartFromStorage())
        }
      } catch (error) {
        setCartItems(loadCartFromStorage())
      } finally {
        setLoading(false)
      }
    }

    loadCart()
  }, [user])

  const persistCart = async (items) => {
    setCartItems(items)
    saveCartToStorage(items)

    if (user?.uid) {
      try {
        await setDoc(cartDocRef(user.uid), { cart: items }, { merge: true })
      } catch (error) {
        console.error('Failed to sync cart to Firestore:', error)
      }
    }
  }

  const checkout = async () => {
    if (!user?.uid) {
      throw new Error('You must be signed in to place an order.')
    }

    if (cartItems.length === 0) {
      throw new Error('Your cart is empty.')
    }

    const orderTotal = cartItems.reduce((sum, item) => sum + (item.price || 0), 0)

    try {
      const ordersCollection = collection(db, 'users', user.uid, 'orders')
      await addDoc(ordersCollection, {
        items: cartItems,
        totalPrice: orderTotal,
        createdAt: serverTimestamp(),
      })

      await persistCart([])
      return orderTotal
    } catch (error) {
      console.error('Checkout failed:', error)
      throw error
    }
  }

  const addToCart = async (movie) => {
    const exists = cartItems.some((item) => item.id === movie.id)
    if (exists) return

    const newItems = [
      ...cartItems,
      {
        ...movie,
        price: movie.price ?? 14.99,
      },
    ]

    await persistCart(newItems)
  }

  const removeFromCart = async (movieId) => {
    const newItems = cartItems.filter((item) => item.id !== movieId)
    await persistCart(newItems)
  }

  const clearCart = async () => {
    await persistCart([])
  }

  const itemCount = useMemo(() => cartItems.length, [cartItems])
  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.price || 0), 0),
    [cartItems],
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        itemCount,
        totalPrice,
        cartCount: itemCount,
        cartTotal: totalPrice,
        addToCart,
        removeFromCart,
        clearCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  return useContext(CartContext)
}
