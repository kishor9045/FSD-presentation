import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div>© {new Date().getFullYear()} Shop Me. All rights reserved.</div>
      <div className="links">Terms • Privacy • Contact</div>
    </footer>
  )
}
