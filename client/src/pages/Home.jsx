import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { fetchProducts } from '../api'
import ProductCard from '../components/ProductCard'

export default function Home({ addToCart }){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const loc = useLocation()

  function qs(name){
    return new URLSearchParams(loc.search).get(name)
  }

  useEffect(()=>{
    const q = qs('q') || ''
    const cat = qs('category') || ''
    setLoading(true)
    fetchProducts(q, cat).then(data => { setProducts(data); setLoading(false) })
  }, [loc.search])

  return (
    <div className="home"><br />
      <h1>Featured products</h1>
      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {products.map(p => (
            <ProductCard key={p.id} p={p} addToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  )
}
