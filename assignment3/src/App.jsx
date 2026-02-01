import React, { useState, useEffect } from 'react'
import { shoes as initialShoes } from './data'
import ShoesList from './components/ShoesList'
import Cart from './components/Cart'
import './index.css'

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('shoe_cart')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  function addToCart(shoe) {
    setCart(prev => {
      const existing = prev.find(item => item.id === shoe.id)
      if (existing) {
        return prev.map(item =>
          item.id === shoe.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...shoe, qty: 1 }]
    })
  }

  function increase(id) {
    setCart(prev => prev.map(i => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))
  }

  function decrease(id) {
    setCart(prev =>
      prev
        .map(i => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter(i => i.qty > 0)
    )
  }

  function removeItem(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  useEffect(() => {
    try {
      localStorage.setItem('shoe_cart', JSON.stringify(cart))
    } catch (e) {
      // ignore write errors
    }
  }, [cart])

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <h1>Shoe Store</h1>
          </div>
        </div>
        <div className="nav">Home &nbsp; Products &nbsp; Categories &nbsp; Contact</div>
      </header>

      <main className="container">
        <section className="left">
          <div className="section-title">Available Shoes</div>
          <ShoesList shoes={initialShoes} onAdd={addToCart} />
        </section>

        <aside className="right">
          <div className="section-title">Cart</div>
          <Cart items={cart} onInc={increase} onDec={decrease} onRemove={removeItem} />
          <div className="hr" />
          <div className="cart-actions">
            <div className="total">Total: ${total}</div>
          </div>
        </aside>
      </main>
    </div>
  )
}
