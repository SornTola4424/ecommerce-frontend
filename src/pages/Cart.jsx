import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from '../store/cartSlice'
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa'
import toast from 'react-hot-toast'

const Cart = () => {
  const dispatch = useDispatch()
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart)
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [shippingMethod, setShippingMethod] = useState('standard')

  const shippingCost = shippingMethod === 'express' ? 12.99 : 4.99
  const discountAmount = totalAmount * discount
  const payable = totalAmount + shippingCost - discountAmount

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SAVE10') {
      setDiscount(0.1)
      toast.success('Coupon applied: 10% off')
    } else {
      setDiscount(0)
      toast.error('Invalid coupon code')
    }
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="card rounded-card shadow-soft p-5 mx-auto" style={{ maxWidth: '520px' }}>
          <h2 className="h4 mb-3">Your Cart is Empty</h2>
          <p className="text-muted-custom mb-4">Add items to your cart and checkout with confidence.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="card rounded-card shadow-soft p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="h4 mb-1">Shopping Cart</h1>
              <p className="text-muted-custom mb-0">You have {totalQuantity} item(s) in your cart.</p>
            </div>
            <button className="btn btn-outline-danger" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>

          <div className="list-group list-group-flush">
            {items.map((item) => (
              <div key={item.id} className="list-group-item px-0 py-3">
                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
                  <div className="cart-item-image flex-shrink-0">
                    <img src={item.image} alt={item.name} className="img-fluid rounded" />
                  </div>
                  <div className="flex-grow-1">
                    <h5 className="mb-1 cart-item-name">{item.name}</h5>
                    {item.description && <p className="text-muted-custom mb-2 cart-item-description">{item.description}</p>}
                    <p className="text-muted-custom mb-2">${item.price.toFixed(2)} each</p>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch(removeFromCart(item.id))}>
                      <FaTrash className="me-1" /> Remove
                    </button>
                  </div>
                  <div className="cart-item-controls text-md-end">
                    <div className="input-group justify-content-start justify-content-md-end">
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => dispatch(decreaseQuantity(item.id))}>
                        <FaMinus />
                      </button>
                      <span className="form-control text-center mx-1" style={{ width: '45px' }}>{item.quantity}</span>
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => dispatch(increaseQuantity(item.id))}>
                        <FaPlus />
                      </button>
                    </div>
                    <p className="mt-2 mb-0 fw-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card rounded-card shadow-soft p-4 mb-4 sticky-aside">
          <h5 className="mb-4">Order summary</h5>
          <div className="mb-3">
            <label className="form-label">Coupon code</label>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="SAVE10"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
              <button className="btn btn-primary" type="button" onClick={applyCoupon}>
                Apply
              </button>
            </div>
          </div>

          <div className="mb-4">
            <h6 className="mb-2">Shipping method</h6>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="shipping"
                id="shippingStandard"
                checked={shippingMethod === 'standard'}
                onChange={() => setShippingMethod('standard')}
              />
              <label className="form-check-label" htmlFor="shippingStandard">
                Standard delivery — $4.99
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="shipping"
                id="shippingExpress"
                checked={shippingMethod === 'express'}
                onChange={() => setShippingMethod('express')}
              />
              <label className="form-check-label" htmlFor="shippingExpress">
                Express delivery — $12.99
              </label>
            </div>
          </div>

          <ul className="list-group mb-4">
            <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0 px-0 pb-0">
              Subtotal
              <span>${totalAmount.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0 px-0 pb-0">
              Discount
              <span>-${discountAmount.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0 px-0 pb-0">
              Shipping
              <span>${shippingCost.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between align-items-center px-0 border-0 px-0">
              <strong>Total</strong>
              <strong>${payable.toFixed(2)}</strong>
            </li>
          </ul>

          <Link to="/checkout" className="btn btn-primary w-100">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
