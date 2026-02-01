import React from 'react'

export default function ShoesList({ shoes, onAdd }) {
  return (
    <div className="shoes-grid">
      {shoes.map(s => (
        <div key={s.id} className="card">
          <img src={s.image} alt={s.name} className="card-img" />
          <div className="card-body">
            <h3>{s.name}</h3>
            <p className="price">${s.price}</p>
            <button aria-label={`Add ${s.name} to cart`} className="btn" onClick={() => onAdd(s)}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
