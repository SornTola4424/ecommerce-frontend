// src/pages/ProductDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { productApi } from '../api/apiService';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import Loader from '../components/common/Loader.jsx';
import { 
  FaHeart, 
  FaRegHeart, 
  FaStar, 
  FaShoppingCart, 
  FaTruck, 
  FaShieldAlt, 
  FaUndo,
  FaArrowLeft,
  FaArrowRight 
} from 'react-icons/fa';
import '../style/product-detail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.id === Number(id));
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        const item = await productApi.getProductById(id);
        setProduct(item);
        const relatedProducts = await productApi.getRelatedProducts(item.category, item.id);
        setRelated(relatedProducts);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= 99) {
      setQuantity(value);
    }
  };

  const incrementQuantity = () => {
    if (quantity < 99) setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  // Generate star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<FaStar key={i} className="star half" />);
      } else {
        stars.push(<FaStar key={i} className="star empty" />);
      }
    }
    return stars;
  };

  if (loading) return <Loader />;
  
  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <div className="error-icon">😕</div>
          <h4>Product Not Found</h4>
          <p>{error}</p>
          <Link to="/products" className="btn btn-cyan">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }
  
  if (!product) return null;

  // Sample product images (in real app, these would come from API)
  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">
            <FaArrowLeft className="me-2" />
            Back to Home
          </Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/products" className="breadcrumb-link">Products</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="row g-4">
          {/* Product Images */}
          <div className="col-lg-6">
            <div className="product-gallery">
              <div className="main-image-wrapper">
                <img
                  src={productImages[activeImage]}
                  className="main-image"
                  alt={product.name}
                />
                {product.stock > 0 ? (
                  <span className="stock-badge in-stock">In Stock</span>
                ) : (
                  <span className="stock-badge out-of-stock">Out of Stock</span>
                )}
              </div>
              <div className="thumbnail-wrapper">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    className={`thumbnail-btn ${activeImage === index ? 'active' : ''}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={img} alt={`Product ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="col-lg-6">
            <div className="product-info">
              <span className="product-category-badge">{product.category}</span>
              
              <h1 className="product-title">{product.name}</h1>
              
              <div className="product-rating-section">
                <div className="stars-container">
                  {renderStars(product.rating || 4.5)}
                </div>
                <span className="rating-count">({product.rating || 4.5})</span>
                <span className="review-count">{product.reviews || 128} Reviews</span>
              </div>

              <div className="product-price-section">
                <span className="current-price">${product.price?.toFixed(2) || '0.00'}</span>
                {product.originalPrice && (
                  <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                )}
                {product.originalPrice && (
                  <span className="discount-badge">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              <p className="product-description-full">{product.description}</p>

              {/* Quantity Selector */}
              <div className="quantity-section">
                <label className="quantity-label">Quantity</label>
                <div className="quantity-selector">
                  <button className="qty-btn" onClick={decrementQuantity}>
                    <FaArrowLeft />
                  </button>
                  <input
                    type="number"
                    className="qty-input"
                    value={quantity}
                    onChange={handleQuantityChange}
                    min="1"
                    max="99"
                  />
                  <button className="qty-btn" onClick={incrementQuantity}>
                    <FaArrowRight />
                  </button>
                  <span className="stock-info">{product.stock || 50} available</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button
                  className="btn btn-add-to-cart"
                  onClick={handleAddToCart}
                >
                  <FaShoppingCart className="me-2" />
                  Add to Cart
                </button>
                <button
                  className="btn btn-wishlist"
                  onClick={handleToggleWishlist}
                >
                  {isWishlisted ? (
                    <>
                      <FaHeart className="me-2 wishlist-active" />
                      Remove from Wishlist
                    </>
                  ) : (
                    <>
                      <FaRegHeart className="me-2" />
                      Add to Wishlist
                    </>
                  )}
                </button>
              </div>

              {/* Product Features */}
              <div className="product-features">
                <div className="feature-item">
                  <FaTruck className="feature-icon" />
                  <div>
                    <span className="feature-title">Free Shipping</span>
                    <span className="feature-desc">On orders over $99</span>
                  </div>
                </div>
                <div className="feature-item">
                  <FaUndo className="feature-icon" />
                  <div>
                    <span className="feature-title">30-Day Returns</span>
                    <span className="feature-desc">Hassle-free returns</span>
                  </div>
                </div>
                <div className="feature-item">
                  <FaShieldAlt className="feature-icon" />
                  <div>
                    <span className="feature-title">Secure Checkout</span>
                    <span className="feature-desc">100% secure payment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details & Specifications */}
        <div className="product-details-section">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="details-card">
                <h4 className="details-title">Product Details</h4>
                <div className="details-content">
                  <p>{product.description}</p>
                  <ul className="specs-list">
                    {Object.entries(product.specifications || {}).map(([key, value]) => (
                      <li key={key}>
                        <span className="spec-key">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="spec-value">{value}</span>
                      </li>
                    ))}
                    <li>
                      <span className="spec-key">Stock Status</span>
                      <span className="spec-value stock-status">
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="related-card">
                <h4 className="related-title">Related Products</h4>
                {related.length === 0 ? (
                  <p className="no-related">No related products available.</p>
                ) : (
                  <div className="related-list">
                    {related.slice(0, 4).map((item) => (
                      <Link to={`/products/${item.id}`} key={item.id} className="related-item">
                        <img src={item.image} alt={item.name} className="related-image" />
                        <div className="related-info">
                          <span className="related-name">{item.name}</span>
                          <span className="related-price">${item.price?.toFixed(2) || '0.00'}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;