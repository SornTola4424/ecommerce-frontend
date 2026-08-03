import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import { orderApi } from '../api/apiService'
import { clearCart } from '../store/cartSlice'
import toast from 'react-hot-toast'

const Checkout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, totalAmount } = useSelector((state) => state.cart)
  const { user } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    company: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    phone: '',
    paymentMethod: 'card'
  })

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await orderApi.createOrder({
        userId: user?.id || 'guest',
        items: items.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: totalAmount,
        shipping: formData,
        paymentMethod: formData.paymentMethod
      })

      dispatch(clearCart())
      toast.success('Order placed successfully!')
      navigate('/profile')
    } catch (error) {
      toast.error('Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="card rounded-card shadow-soft p-4">
          <h1 className="h4 mb-4">Checkout</h1>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full name</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Company (optional)</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Postal code</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                >
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Australia</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <h5 className="mb-3">Payment method</h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="form-check card p-3 rounded-card">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      id="paymentCard"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    />
                    <label className="form-check-label ms-2" htmlFor="paymentCard">
                      Credit card
                    </label>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-check card p-3 rounded-card">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      id="paymentPaypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'paypal' })}
                    />
                    <label className="form-check-label ms-2" htmlFor="paymentPaypal">
                      PayPal
                    </label>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="form-check card p-3 rounded-card">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      id="paymentCash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cash' })}
                    />
                    <label className="form-check-label ms-2" htmlFor="paymentCash">
                      Cash on delivery
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg mt-4" disabled={loading}>
              {loading ? 'Processing...' : `Place order • $${totalAmount.toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card rounded-card shadow-soft p-4 sticky-aside">
          <h5 className="mb-4">Order summary</h5>
          <ul className="list-group list-group-flush mb-4">
            <li className="list-group-item px-0 d-flex justify-content-between align-items-center">
              Subtotal
              <span>${totalAmount.toFixed(2)}</span>
            </li>
            <li className="list-group-item px-0 d-flex justify-content-between align-items-center">
              Shipping
              <span>Free</span>
            </li>
            <li className="list-group-item px-0 d-flex justify-content-between align-items-center fw-bold">
              Total
              <span>${totalAmount.toFixed(2)}</span>
            </li>
          </ul>
          <p className="text-muted-custom mb-0">Secure checkout with trusted payment providers and fast order confirmation.</p>
        </div>
      </div>
    </div>
  )
}

export default Checkout
