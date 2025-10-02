import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProduct } from '../api'

export default function ProductPage({ addToCart }){
  const { id } = useParams()
  const [p, setP] = useState(null)
  useEffect(()=>{ fetchProduct(id).then(setP).catch(()=>setP(null)) }, [id])
  if(!p) return <div style={{padding:20}}>Product not found.</div>
  return (
    <div className="product-page">
      <img src={p.image} alt={p.title} />
      <div className="info">
        <h2>{p.title}</h2>
        <p className="muted">{p.category}</p>
        <p>{p.desc}</p>
        <h3>₹{p.price.toFixed(2)}</h3>
        <button className="btn" onClick={()=>addToCart(p)}>Add to cart</button>
      </div>
    </div>
  )
}
