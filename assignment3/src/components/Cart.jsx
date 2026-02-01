import React from 'react'

export default function Cart({ items, onInc, onDec, onRemove }) {
  if (items.length === 0) return <p className="empty">Your cart is empty.</p>

  return (
    <div className="cart">
      {items.map(it => (
        <div key={it.id} className="cart-row">
          <img src={it.image} alt={it.name} className="thumb" />
          <div className="cart-info">
            <div className="name">{it.name}</div>
            <div className="price">Price: ${it.price}</div>
          </div>
          <div className="qty-controls">
            <button aria-label={`Decrease ${it.name}`} className="small" onClick={() => onDec(it.id)}>-</button>
            <span className="qty">{it.qty}</span>
            <button aria-label={`Increase ${it.name}`} className="small plus" onClick={() => onInc(it.id)}>+</button>
            <button aria-label={`Remove ${it.name}`} className="small remove" onClick={() => onRemove(it.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="hr" />
    </div>
  )
}
