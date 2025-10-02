import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header({ cartCount, user, setUser }){
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const nav = useNavigate()

  function doSearch(e){
    e.preventDefault();
    nav('/?q=' + encodeURIComponent(q))
  }

  function logout(){ setUser(null); localStorage.removeItem('user') }

  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">Shop Me</Link>
      </div>

      <form className="search" onSubmit={doSearch}>
        <input placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        <button type="submit">Search</button>
      </form>

      <nav className={`nav ${open? 'open':''}`}> 
        <Link to="/">Home</Link>
        <Link to="/?category=clothing">Clothing</Link>
        <Link to="/?category=home">Home</Link>
        <Link to="/?category=electronics">Electronics</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="btn">Signup</Link>
          </>
        ) : (
          <>
            <span className="user">Hi, {user.name || user.email}</span>
            <button onClick={logout} className="btn ghost">Logout</button>
          </>
        )}
      </nav>

      <button className="hamburger" onClick={()=>setOpen(v=>!v)}>{open? '✕' : '☰'}</button>
    </header>
  )
}
