import React, { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'brewbite_cart'

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.item.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.id) }
    case 'UPDATE_QTY': {
      if (action.qty <= 0) {
        return { ...state, items: state.items.filter(i => i.id !== action.id) }
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.id ? { ...i, qty: action.qty } : i
        ),
      }
    }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    case 'SET_COUPON':
      return { ...state, coupon: action.coupon }
    case 'REMOVE_COUPON':
      return { ...state, coupon: null }
    case 'HYDRATE':
      return action.state
    default:
      return state
  }
}

const initialState = { items: [], coupon: null }

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : init
    } catch {
      return init
    }
  })

  // Toast state — managed here so any component can trigger it
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('Added to Cart!')
  const toastTimerRef = React.useRef(null)

  const showToast = useCallback((msg = 'Added to Cart!') => {
    setToastMessage(msg)
    setToastVisible(true)
    clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2000)
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = subtotal > 0 ? (subtotal >= 500 ? 0 : 40) : 0
  const taxRate = 0.05
  const tax = Math.round(subtotal * taxRate)

  let discount = 0
  if (state.coupon) {
    if (state.coupon.type === 'percent') discount = Math.round(subtotal * state.coupon.discount / 100)
    else discount = state.coupon.discount
  }

  const total = subtotal + delivery + tax - discount

  return (
    <CartContext.Provider value={{ state, dispatch, itemCount, subtotal, delivery, tax, discount, total, toastVisible, toastMessage, showToast }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
