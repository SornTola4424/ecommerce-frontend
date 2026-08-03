import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { categories } from '../../api/mockData'
import { logout } from '../../store/authSlice'
import { FaHeart, FaShoppingCart, FaSearch, FaUser } from 'react-icons/fa'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const { totalQuantity } = useSelector((state) => state.cart)
  const { user } = useSelector((state) => state.auth)
  const wishlistCount = useSelector((state) => state.wishlist.items.length)

  const handleLogout = () => {
    dispatch(logout())
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          ShopEasy
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                Products
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link text-decoration-none"
                id="categoriesDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </button>
              <ul className="dropdown-menu" aria-labelledby="categoriesDropdown">
                {categories.map((category) => (
                  <li key={category}>
                    <Link className="dropdown-item" to={`/products?category=${encodeURIComponent(category)}`}>
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/wishlist">
                Wishlist
              </NavLink>
            </li>
          </ul>

          <form className="d-flex me-3" onSubmit={handleSearchSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search products"
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">
              <FaSearch />
            </button>
          </form>

          <div className="d-flex align-items-center gap-2">
            <Link to="/wishlist" className="btn btn-outline-secondary position-relative">
              <FaHeart />
              {wishlistCount > 0 && (
                <span className="badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle p-1">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="btn btn-outline-secondary position-relative">
              <FaShoppingCart />
              {totalQuantity > 0 && (
                <span className="badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle p-1">
                  {totalQuantity}
                </span>
              )}
            </Link>
            {user ? (
              <div className="btn-group">
                <Link to="/profile" className="btn btn-outline-secondary d-flex align-items-center gap-2">
                  <FaUser /> {user.name.split(' ')[0]}
                </Link>
                <button className="btn btn-outline-secondary" onClick={handleLogout} type="button">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-primary">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
