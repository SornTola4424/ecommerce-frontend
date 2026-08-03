import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { orderApi } from '../api/apiService'
import { logout } from '../store/authSlice'
import { removeFromWishlist } from '../store/wishlistSlice'
import { Link } from 'react-router-dom'

const Profile = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const wishlistItems = useSelector((state) => state.wishlist.items)
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    const loadOrders = async () => {
      const allOrders = await orderApi.getOrders()
      setOrders(allOrders.filter((order) => order.userId === user?.id))
    }

    if (user) {
      loadOrders()
    }
  }, [user])

  if (!user) {
    return null
  }

  return (
    <div className="row gy-4">
      <div className="col-lg-8">
        <div className="card rounded-card shadow-soft p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
            <div>
              <h1 className="h4 mb-1">Hello, {user.name}</h1>
              <p className="text-muted-custom mb-0">Manage profile details, saved items, and order history all in one place.</p>
            </div>
            <button className="btn btn-outline-danger" onClick={() => dispatch(logout())}>
              Logout
            </button>
          </div>

          <div className="mb-4">
            <div className="nav nav-tabs">
              <button className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                Profile
              </button>
              <button className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                Orders
              </button>
              <button className={`nav-link ${activeTab === 'wishlist' ? 'active' : ''}`} onClick={() => setActiveTab('wishlist')}>
                Wishlist
              </button>
            </div>
          </div>

          {activeTab === 'profile' && (
            <div>
              <h5 className="mb-3">Account details</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-3 bg-light rounded-3">
                    <p className="text-muted-custom mb-1">Name</p>
                    <p className="fw-semibold mb-0">{user.name}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 bg-light rounded-3">
                    <p className="text-muted-custom mb-1">Email</p>
                    <p className="fw-semibold mb-0">{user.email}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h5 className="mb-3">Order history</h5>
              {orders.length === 0 ? (
                <p className="text-muted-custom">No completed orders yet.</p>
              ) : (
                <div className="list-group">
                  {orders.map((order) => (
                    <div key={order.id} className="list-group-item rounded-card mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h6 className="mb-0">Order {order.id}</h6>
                        <span className="badge bg-primary">{order.status}</span>
                      </div>
                      <p className="text-muted-custom mb-1">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                      <p className="mb-1">Total: ${order.total.toFixed(2)}</p>
                      <p className="text-muted-custom mb-0">Items: {order.items.length}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h5 className="mb-3">Saved items</h5>
              {wishlistItems.length === 0 ? (
                <p className="text-muted-custom">Your wishlist is empty. Add your favorite products from the catalog.</p>
              ) : (
                <div className="row g-3">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="col-12 col-md-6">
                      <div className="card rounded-card shadow-sm h-100">
                        <img src={item.image} className="product-image" alt={item.name} />
                        <div className="card-body">
                          <h6>{item.name}</h6>
                          <p className="text-muted-custom mb-3">${item.price.toFixed(2)}</p>
                          <div className="d-flex gap-2">
                            <Link to={`/products/${item.id}`} className="btn btn-outline-primary btn-sm">
                              View
                            </Link>
                            <button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(removeFromWishlist(item.id))}>
                              Remove
                            </button>
                          </div>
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

      <div className="col-lg-4">
        <div className="card rounded-card shadow-soft p-4 h-100">
          <h5 className="mb-3">Quick links</h5>
          <div className="list-group list-group-flush">
            <Link to="/products" className="list-group-item list-group-item-action rounded-3">
              Browse products
            </Link>
            <Link to="/cart" className="list-group-item list-group-item-action rounded-3">
              View your cart
            </Link>
            <Link to="/checkout" className="list-group-item list-group-item-action rounded-3">
              Continue checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
