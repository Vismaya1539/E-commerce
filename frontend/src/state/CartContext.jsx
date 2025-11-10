import { createContext, useContext, useMemo, useState } from 'react'

const CartCtx = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const add = (product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(it => it._id === product._id)
      if (existing) {
        return prev.map(it => it._id === product._id ? { ...it, qty: it.qty + qty } : it)
      }
      return [...prev, { ...product, qty }]
    })
  }

  const remove = (id) => setItems(prev => prev.filter(it => it._id !== id))
  const updateQty = (id, qty) => setItems(prev => prev.map(it => it._id === id ? { ...it, qty: Math.max(1, qty) } : it))
  const clear = () => setItems([])

  const value = useMemo(() => ({ items, add, remove, updateQty, clear }), [items])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
