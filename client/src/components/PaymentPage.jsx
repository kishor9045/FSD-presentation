import React from "react"
import { useLocation, useNavigate } from "react-router-dom"

export default function PaymentPage({ clearCart }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { cart, total } = location.state || { cart: [], total: 0 }

  function handlePayment(e) {
    e.preventDefault()
    alert("✅ Order Successful! Thank you for shopping.")
    clearCart()        // Empty cart after payment
    navigate("/")      // Redirect back to home
  }

  return (
    <div className="payment-page">
      <h2>Payment Page</h2>
      <p>Total Amount: <strong>₹{total.toFixed(2)}</strong></p>


      <form onSubmit={handlePayment} className="payment-form">
            <label for="name">Full Name</label>
            <input type="text" className="paymentInp" id="name" placeholder="John Doe" required />

            <label for="address">Address</label>
            <input type="text" className="paymentInp" id="address" placeholder="123 Main St" required />

            <label for="city">City</label>
            <input type="text" className="paymentInp" id="city" placeholder="New York" required />

            <label for="zip">ZIP Code</label>
            <input type="text" className="paymentInp" id="zip" placeholder="10001" required />

            <label for="country">Country</label>
            <select id="country" required className="paymentInp">
                <option value="">Select Country</option>
                <option value="US">United States</option>
                <option value="IN">India</option>
                <option value="UK">United Kingdom</option>
            </select>
        <label>
          Card Number:
          <input type="text" className="paymentInp" placeholder="1234 5678 9012 3456" required />
        </label>
        <label>
          Expiry Date:
          <input type="text" className="paymentInp" placeholder="MM/YY" required />
        </label>
        <label>
          CVV:
          <input type="password" className="paymentInp" placeholder="123" required />
        </label>
        <button type="submit" className="place-order-btn">Pay Now</button>
      </form>
    </div>
  )
}
