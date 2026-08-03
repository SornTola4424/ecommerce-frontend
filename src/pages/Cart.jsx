// src/pages/Cart.jsx
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  increaseQuantity, 
  decreaseQuantity, 
  removeFromCart, 
  clearCart 
} from '../store/cartSlice';
import { 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaShoppingCart, 
  FaTruck, 
  FaTag,
  FaArrowLeft,
  FaArrowRight,
  FaGift,
  FaShieldAlt // ← This was missing!
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import '../style/cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [shippingMethod, setShippingMethod] = useState('standard');

  const shippingCost = shippingMethod === 'express' ? 12.99 : 4.99;
  const discountAmount = totalAmount * discount;
  const payable = totalAmount + shippingCost - discountAmount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SAVE10') {
      setDiscount(0.1);
      toast.success('🎉 Coupon applied: 10% off!');
    } else if (coupon.trim().toUpperCase() === 'WELCOME20') {
      setDiscount(0.2);
      toast.success('🎉 Welcome coupon applied: 20% off!');
    } else if (coupon.trim().toUpperCase() === 'FREESHIP') {
      toast.success('🎉 Free shipping applied!');
      // Handle free shipping logic
    } else {
      setDiscount(0);
      toast.error('Invalid coupon code');
    }
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart());
      toast.success('Cart cleared');
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty-page">
        <div className="container">
          <div className="cart-empty-container">
            <div className="empty-cart-icon">🛒</div>
            <h2 className="empty-cart-title">Your Cart is Empty</h2>
            <p className="empty-cart-text">
              Looks like you haven't added any items to your cart yet.
              <br />
              Start shopping and discover amazing products!
            </p>
            <Link to="/products" className="btn btn-cyan btn-empty-cart">
              Browse Products
              <FaArrowRight className="ms-2" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Page Header */}
        <div className="cart-header">
          <h1 className="cart-title">
            <FaShoppingCart className="cart-title-icon" />
            Shopping Cart
          </h1>
          <p className="cart-subtitle">
            You have <strong>{totalQuantity}</strong> item{totalQuantity > 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="cart-items-card">
              <div className="cart-items-header">
                <span className="items-count">{totalQuantity} Items</span>
                <button 
                  className="btn-clear-cart" 
                  onClick={handleClearCart}
                >
                  <FaTrash className="me-2" />
                  Clear Cart
                </button>
              </div>

              <div className="cart-items-list">
                {items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                      <span className="item-category">{item.category}</span>
                    </div>
                    
                    <div className="cart-item-info">
                      <Link to={`/products/${item.id}`} className="item-name">
                        {item.name}
                      </Link>
                      <p className="item-description">{item.description}</p>
                      <div className="item-price-mobile">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button 
                          className="qty-btn"
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          disabled={item.quantity <= 1}
                        >
                          <FaMinus />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => dispatch(increaseQuantity(item.id))}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      
                      <div className="item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      
                      <button 
                        className="btn-remove"
                        onClick={() => {
                          dispatch(removeFromCart(item.id));
                          toast.success('Item removed from cart');
                        }}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-items-footer">
                <Link to="/products" className="continue-shopping">
                  <FaArrowLeft className="me-2" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="order-summary-card">
              <h5 className="summary-title">Order Summary</h5>

              {/* Coupon Section */}
              <div className="coupon-section">
                <div className="coupon-input-wrapper">
                  <input
                    type="text"
                    className="coupon-input"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && applyCoupon()}
                  />
                  <button className="coupon-btn" onClick={applyCoupon}>
                    <FaTag />
                  </button>
                </div>
                <div className="coupon-hint">
                  Try: SAVE10, WELCOME20, FREESHIP
                </div>
              </div>

              {/* Shipping Method */}
              <div className="shipping-section">
                <h6 className="shipping-title">
                  <FaTruck className="me-2" />
                  Shipping Method
                </h6>
                <div className="shipping-options">
                  <label className={`shipping-option ${shippingMethod === 'standard' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="shipping"
                      value="standard"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                    />
                    <div>
                      <span className="option-name">Standard</span>
                      <span className="option-price">$4.99</span>
                      <span className="option-desc">3-5 business days</span>
                    </div>
                  </label>
                  <label className={`shipping-option ${shippingMethod === 'express' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="shipping"
                      value="express"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                    />
                    <div>
                      <span className="option-name">Express</span>
                      <span className="option-price">$12.99</span>
                      <span className="option-desc">1-2 business days</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="cost-breakdown">
                <div className="cost-row">
                  <span>Subtotal</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="cost-row discount">
                    <span>Discount ({discount * 100}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="cost-row">
                  <span>Shipping</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                {totalAmount > 99 && (
                  <div className="cost-row free-shipping">
                    <span>🎉 Free Shipping Applied!</span>
                    <span>-$0.00</span>
                  </div>
                )}
                <div className="cost-divider"></div>
                <div className="cost-row total">
                  <span>Total</span>
                  <span>${payable.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link to="/checkout" className="btn-checkout">
                Proceed to Checkout
                <FaArrowRight className="ms-2" />
              </Link>

              {/* Secure Checkout Badge */}
              <div className="secure-badge">
                <FaShieldAlt className="me-2" />
                Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;