// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { products, categories } from '../api/mockData';
import { FaArrowRight, FaStar, FaTruck, FaShieldAlt, FaHeadset, FaEye, FaShoppingCart, FaHeart, FaRegHeart } from 'react-icons/fa';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import '../style/home.css';

const Home = () => {
  const dispatch = useDispatch();
  const featuredProducts = products.slice(0, 4);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (product, e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
  };

  const isWishlisted = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-7">
              <span className="hero-badge">
                 Elevate Your Shopping Experience
              </span>
              <h1 className="hero-title">
                Modern ecommerce for <br />
                <span className="text-cyan">ambitious brands</span> and
                fast-growing stores.
              </h1>
              <p className="hero-description">
                Discover curated collections, advanced product discovery, and 
                checkout flows tailored for high-conversion marketplaces.
              </p>
              <div className="hero-buttons">
                <Link to="/products" className="btn btn-cyan btn-hero">
                  Browse Catalog
                  <FaArrowRight className="ms-2" />
                </Link>
                <Link to="/wishlist" className="btn btn-outline-cyan btn-hero">
                  <FaHeart className="me-2" />
                  View Wishlist
                </Link>
              </div>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="categories-card">
                <h5 className="categories-title">
                  <span className="text-cyan">✦</span> Top Categories
                </h5>
                <div className="row g-3">
                  {categories.slice(1, 5).map((category) => (
                    <div key={category} className="col-6">
                      <Link
                        to={`/products?category=${encodeURIComponent(category)}`}
                        className="category-item"
                      >
                        {category}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-blob"></div>
      </section>

      {/* Featured Collections */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-badge">Featured Collections</span>
              <h2 className="section-title">
                Shop What <span className="text-cyan">Customers Love</span>
              </h2>
            </div>
            <Link to="/products" className="view-all-link">
              See All Products
              <FaArrowRight className="ms-2" />
            </Link>
          </div>

          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="col-12 col-md-6 col-xl-3">
                <div className="product-card-modern">
                  <div className="product-image-wrapper">
                    <img
                      src={product.image}
                      className="product-image"
                      alt={product.name}
                    />
                      
                    
                    {/* Wishlist Button on Image */}
                    <button
                      className="wishlist-btn-image"
                      onClick={(e) => handleToggleWishlist(product, e)}
                      aria-label={isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      {isWishlisted(product.id) ? (
                        <FaHeart className="wishlist-active" />
                      ) : (
                        <FaRegHeart />
                      )}
                    </button>
                    
                    {/* Quick Action Buttons on Hover */}
                    <div className="product-quick-actions">
                      <Link 
                        to={`/products/${product.id}`} 
                        className="quick-action-btn"
                        aria-label="View details"
                      >
                        <FaEye />
                      </Link>
                      <button 
                        className="quick-action-btn"
                        onClick={(e) => handleAddToCart(product, e)}
                        aria-label="Add to cart"
                      >
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>
                  
                  <div className="product-body">
                    <span className="product-category">{product.category}</span>
                    <Link to={`/products/${product.id}`} className="product-name-link">
                      <h5 className="product-name">{product.name}</h5>
                    </Link>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-rating">
                      <FaStar className="star" />
                      <FaStar className="star" />
                      <FaStar className="star" />
                      <FaStar className="star" />
                      <FaStar className="star" />
                      <span className="rating-count">(128)</span>
                    </div>
                    
                    <div className="product-footer">
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      <div className="product-action-buttons">
                        <Link
                          to={`/products/${product.id}`}
                          className="btn btn-outline-cyan btn-sm btn-details-custom"
                        >
                          <FaEye className="me-1" />
                          Details
                        </Link>
                        <button
                          className="btn btn-cyan btn-sm btn-add-cart"
                          onClick={(e) => handleAddToCart(product, e)}
                        >
                          <FaShoppingCart className="me-1" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaTruck />
                </div>
                <h5 className="feature-title">1.2K+ Trusted Customers</h5>
                <p className="feature-description">
                  We support modern stores with fast discovery, helpful product 
                  details, and an easy buy flow.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaShieldAlt />
                </div>
                <h5 className="feature-title">4.9/5 Top Product Experience</h5>
                <p className="feature-description">
                  Crisp product pages, fast filters, and robust checkout make 
                  shopping faster for buyers.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaHeadset />
                </div>
                <h5 className="feature-title">24/7 Support-Ready Operations</h5>
                <p className="feature-description">
                  Use the store backend or local demo flow to manage orders, 
                  wishlist, and customer accounts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;