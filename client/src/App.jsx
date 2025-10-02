import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import PaymentPage from "./components/PaymentPage"

export default function App(){
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')||'[]'))
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')||'null'))

  useEffect(()=> localStorage.setItem('cart', JSON.stringify(cart)), [cart])
  useEffect(()=> localStorage.setItem('user', JSON.stringify(user)), [user])

  function addToCart(item){
    setCart(prev => {
      const found = prev.find(p => p.id===item.id)
      if(found) return prev.map(p => p.id===item.id ? { ...p, qty: p.qty+1 } : p)
      return [ ...prev, { ...item, qty: 1 } ]
    })
  }
  function removeFromCart(id){ setCart(prev => prev.filter(p=>p.id!==id)) }
  function updateQty(id, qty){ setCart(prev => prev.map(p=> p.id===id ? { ...p, qty } : p)) }
  function clearCart(){ setCart([]) }

  return (
    <div className="app-root">
      <Header cartCount={cart.reduce((s,i)=>s+i.qty,0)} user={user} setUser={setUser} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} clearCart={clearCart} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/payment" element={<PaymentPage clearCart={clearCart} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
