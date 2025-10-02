import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Cart({ cart, removeFromCart, updateQty }) {
  const total = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart])
  const navigate = useNavigate()

  if (cart.length === 0) return <div className="cart-empty">Your cart is empty</div>

  function goToPayment() {
    // Navigate to payment page with cart + total
    navigate("/payment", { state: { cart, total } })
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.map(it => (
          <div className="cart-item" key={it.id}>
            <img src={it.image} alt={it.title} />
            <div className="meta">
              <strong>{it.title}</strong>
              <div>₹{it.price.toFixed(2)}</div>
              <div className="qty">
                <button className="btn" onClick={() => updateQty(it.id, Math.max(1, it.qty - 1))}>-</button>
                <span>{it.qty}</span>
                <button className='btn' onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
              </div>
            </div>
            <button className="btn ghost" onClick={() => removeFromCart(it.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ₹{total.toFixed(2)}</h3>
        <button className="btn" onClick={goToPayment}>Proceed to Payment</button>
      </div>
    </div>
  )
}
