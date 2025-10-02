import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ p, addToCart }){
  return (
    <div className="card">
      <Link to={`/product/${p.id}`}>
        <img src={p.image} alt={p.title} />
      </Link>
      <div className="card-body">
        <h3>{p.title}</h3>
        <p className="muted">{p.category}</p>
        <div className="row">
          <strong>₹{p.price.toFixed(2)}</strong>
          <button onClick={()=>addToCart(p)} className="btn small">Add</button>
        </div>
      </div>
    </div>
  )
}
