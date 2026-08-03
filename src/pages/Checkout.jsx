// src/pages/Checkout.jsx
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import { orderApi } from '../api/apiService';
import { clearCart } from '../store/cartSlice';
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaCreditCard, 
  FaPaypal, 
  FaMoneyBillWave,
  FaTruck,
  FaShieldAlt,
  FaLock,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBuilding,
  FaGlobe
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import '../style/checkout.css';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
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
  });

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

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
      });

      dispatch(clearCart());
      toast.success('Order placed successfully! 🎉');
      navigate('/profile');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: FaCreditCard },
    { id: 'paypal', label: 'PayPal', icon: FaPaypal },
    { id: 'cash', label: 'Cash on Delivery', icon: FaMoneyBillWave },
  ];

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Page Header */}
        <div className="checkout-header">
          <button 
            className="back-to-cart"
            onClick={() => navigate('/cart')}
          >
            <FaArrowLeft className="me-2" />
            Back to Cart
          </button>
          <h1 className="checkout-title">Checkout</h1>
          <p className="checkout-subtitle">
            Complete your order with confidence
          </p>
        </div>

        <div className="row g-4">
          {/* Checkout Form */}
          <div className="col-lg-8">
            <div className="checkout-form-card">
              <form onSubmit={handleSubmit}>
                {/* Personal Information */}
                <div className="form-section">
                  <h5 className="section-title">
                    <FaUser className="section-icon" />
                    Personal Information
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <div className="input-wrapper">
                        <FaUser className="input-icon" />
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Enter your full name"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <div className="input-wrapper">
                        <FaEnvelope className="input-icon" />
                        <input
                          type="email"
                          className="form-input"
                          placeholder="Enter your email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <div className="input-wrapper">
                        <FaPhone className="input-icon" />
                        <input
                          type="tel"
                          className="form-input"
                          placeholder="Enter your phone number"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Company (Optional)</label>
                      <div className="input-wrapper">
                        <FaBuilding className="input-icon" />
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Enter your company name"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="form-section">
                  <h5 className="section-title">
                    <FaTruck className="section-icon" />
                    Shipping Address
                  </h5>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Street Address</label>
                      <div className="input-wrapper">
                        <FaMapMarkerAlt className="input-icon" />
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Enter your street address"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-input form-input-simple"
                        placeholder="City"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Postal Code</label>
                      <input
                        type="text"
                        className="form-input form-input-simple"
                        placeholder="Postal code"
                        required
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Country</label>
                      <div className="input-wrapper">
                        <FaGlobe className="input-icon" />
                        <select
                          className="form-input form-select-custom"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        >
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                          <option>Australia</option>
                          <option>Germany</option>
                          <option>France</option>
                          <option>Japan</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="form-section">
                  <h5 className="section-title">
                    <FaCreditCard className="section-icon" />
                    Payment Method
                  </h5>
                  <div className="payment-methods">
                    {paymentMethods.map(({ id, label, icon: Icon }) => (
                      <label
                        key={id}
                        className={`payment-option ${formData.paymentMethod === id ? 'active' : ''}`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={id}
                          checked={formData.paymentMethod === id}
                          onChange={() => setFormData({ ...formData, paymentMethod: id })}
                        />
                        <div className="payment-option-content">
                          <Icon className="payment-icon" />
                          <span className="payment-label">{label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="btn-place-order"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      Place Order
                      <FaArrowRight className="ms-2" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="order-summary-card">
              <h5 className="summary-title">Order Summary</h5>
              
              {/* Order Items */}
              <div className="order-items">
                {items.slice(0, 3).map((item) => (
                  <div key={item.id} className="order-item">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="order-item-image" 
                    />
                    <div className="order-item-info">
                      <span className="order-item-name">{item.name}</span>
                      <span className="order-item-qty">Qty: {item.quantity}</span>
                    </div>
                    <span className="order-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                {items.length > 3 && (
                  <div className="order-more">
                    + {items.length - 3} more items
                  </div>
                )}
              </div>

              {/* Cost Breakdown */}
              <div className="cost-breakdown">
                <div className="cost-row">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="cost-row">
                  <span>Shipping</span>
                  <span className="free-shipping">Free</span>
                </div>
                <div className="cost-row">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="cost-divider"></div>
                <div className="cost-row total">
                  <span>Total</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Secure Checkout Badge */}
              <div className="secure-badge">
                <FaLock className="me-2" />
                Secure Checkout
                <FaShieldAlt className="ms-2" />
              </div>
              
              <p className="secure-text">
                Your payment information is encrypted and secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;