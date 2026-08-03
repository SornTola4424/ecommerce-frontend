// src/pages/Profile.jsx
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { orderApi } from '../api/apiService';
import { logout } from '../store/authSlice';
import { removeFromWishlist } from '../store/wishlistSlice';
import { Link } from 'react-router-dom';
import { 
  FaUser, 
  FaEnvelope, 
  FaSignOutAlt, 
  FaShoppingBag, 
  FaHeart, 
  FaUserCircle,
  FaBox,
  FaStar,
  FaTruck,
  FaClock,
  FaCheckCircle,
  FaArrowRight,
  FaTrash,
  FaEye
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import '../style/profile.css';

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      try {
        const allOrders = await orderApi.getOrders();
        setOrders(allOrders.filter((order) => order.userId === user?.id));
      } catch (error) {
        console.error('Error loading orders:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadOrders();
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
  };

  const handleRemoveFromWishlist = (id, name) => {
    dispatch(removeFromWishlist(id));
    toast.success(`${name} removed from wishlist`);
  };

  const getOrderStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'delivered':
        return <FaCheckCircle className="status-icon delivered" />;
      case 'shipped':
        return <FaTruck className="status-icon shipped" />;
      case 'pending':
        return <FaClock className="status-icon pending" />;
      default:
        return <FaBox className="status-icon" />;
    }
  };

  const getOrderStatusClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'delivered': return 'status-delivered';
      case 'shipped': return 'status-shipped';
      case 'pending': return 'status-pending';
      default: return 'status-default';
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="profile-page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <FaUserCircle className="avatar-icon" />
          </div>
          <div className="profile-info">
            <h1 className="profile-name">Hello, {user.name} 👋</h1>
            <p className="profile-email">
              <FaEnvelope className="me-2" />
              {user.email}
            </p>
            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-value">{orders.length}</span>
                <span className="stat-label">Orders</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-value">{wishlistItems.length}</span>
                <span className="stat-label">Wishlist</span>
              </div>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>

        <div className="row g-4">
          {/* Main Content */}
          <div className="col-lg-8">
            <div className="profile-card">
              {/* Tabs */}
              <div className="profile-tabs">
                <button 
                  className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <FaUser className="me-2" />
                  Profile
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                  onClick={() => setActiveTab('orders')}
                >
                  <FaShoppingBag className="me-2" />
                  Orders
                  {orders.length > 0 && (
                    <span className="tab-badge">{orders.length}</span>
                  )}
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
                  onClick={() => setActiveTab('wishlist')}
                >
                  <FaHeart className="me-2" />
                  Wishlist
                  {wishlistItems.length > 0 && (
                    <span className="tab-badge">{wishlistItems.length}</span>
                  )}
                </button>
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="profile-details">
                    <h5 className="section-title">
                      <FaUser className="section-icon" />
                      Account Details
                    </h5>
                    <div className="details-grid">
                      <div className="detail-item">
                        <span className="detail-label">Full Name</span>
                        <span className="detail-value">{user.name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Email Address</span>
                        <span className="detail-value">{user.email}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Member Since</span>
                        <span className="detail-value">
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '2024'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Account Status</span>
                        <span className="detail-value status-active">
                          <span className="status-dot"></span>
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                  <div className="orders-section">
                    <h5 className="section-title">
                      <FaShoppingBag className="section-icon" />
                      Order History
                    </h5>
                    {loading ? (
                      <div className="loading-orders">
                        <div className="spinner"></div>
                        <p>Loading orders...</p>
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="empty-state">
                        <div className="empty-icon">📦</div>
                        <h6>No orders yet</h6>
                        <p>Start shopping to see your orders here</p>
                        <Link to="/products" className="btn btn-cyan btn-sm">
                          Browse Products
                          <FaArrowRight className="ms-2" />
                        </Link>
                      </div>
                    ) : (
                      <div className="orders-list">
                        {orders.map((order) => (
                          <div key={order.id} className="order-card">
                            <div className="order-header">
                              <div className="order-id">
                                <span className="order-label">Order #</span>
                                <span className="order-number">{order.id}</span>
                              </div>
                              <span className={`order-status ${getOrderStatusClass(order.status)}`}>
                                {getOrderStatusIcon(order.status)}
                                {order.status || 'Pending'}
                              </span>
                            </div>
                            <div className="order-body">
                              <div className="order-date">
                                <FaClock className="me-2" />
                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </div>
                              <div className="order-items-count">
                                {order.items.length} item{order.items.length > 1 ? 's' : ''}
                              </div>
                              <div className="order-total">
                                <span className="total-label">Total:</span>
                                <span className="total-amount">${order.total?.toFixed(2) || '0.00'}</span>
                              </div>
                            </div>
                            <div className="order-footer">
                              <Link to={`/orders/${order.id}`} className="view-order-btn">
                                View Details
                                <FaArrowRight className="ms-2" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <div className="wishlist-section">
                    <h5 className="section-title">
                      <FaHeart className="section-icon" />
                      Saved Items
                    </h5>
                    {wishlistItems.length === 0 ? (
                      <div className="empty-state">
                        <div className="empty-icon">💔</div>
                        <h6>Your wishlist is empty</h6>
                        <p>Save your favorite products to revisit them later</p>
                        <Link to="/products" className="btn btn-cyan btn-sm">
                          Browse Products
                          <FaArrowRight className="ms-2" />
                        </Link>
                      </div>
                    ) : (
                      <div className="wishlist-grid">
                        {wishlistItems.map((item) => (
                          <div key={item.id} className="wishlist-item-card">
                            <div className="wishlist-item-image">
                              <img src={item.image} alt={item.name} />
                            </div>
                            <div className="wishlist-item-info">
                              <Link to={`/products/${item.id}`} className="wishlist-item-name">
                                {item.name}
                              </Link>
                              <span className="wishlist-item-price">
                                ${item.price?.toFixed(2) || '0.00'}
                              </span>
                              <div className="wishlist-item-actions">
                                <Link 
                                  to={`/products/${item.id}`} 
                                  className="btn-view"
                                >
                                  <FaEye />
                                  View
                                </Link>
                                <button 
                                  className="btn-remove-wishlist"
                                  onClick={() => handleRemoveFromWishlist(item.id, item.name)}
                                >
                                  <FaTrash />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="sidebar-card">
              <h5 className="sidebar-title">
                <FaStar className="sidebar-icon" />
                Quick Links
              </h5>
              <div className="sidebar-links">
                <Link to="/products" className="sidebar-link">
                  <FaShoppingBag className="link-icon" />
                  Browse Products
                  <FaArrowRight className="link-arrow" />
                </Link>
                <Link to="/cart" className="sidebar-link">
                  <FaBox className="link-icon" />
                  View Your Cart
                  <FaArrowRight className="link-arrow" />
                </Link>
                <Link to="/checkout" className="sidebar-link">
                  <FaTruck className="link-icon" />
                  Continue Checkout
                  <FaArrowRight className="link-arrow" />
                </Link>
                <Link to="/wishlist" className="sidebar-link">
                  <FaHeart className="link-icon" />
                  My Wishlist
                  <FaArrowRight className="link-arrow" />
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="sidebar-card mt-4">
              <h5 className="sidebar-title">Quick Stats</h5>
              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-number">{orders.length}</span>
                  <span className="stat-text">Total Orders</span>
                </div>
                <div className="stat-box">
                  <span className="stat-number">{wishlistItems.length}</span>
                  <span className="stat-text">Wishlist Items</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;