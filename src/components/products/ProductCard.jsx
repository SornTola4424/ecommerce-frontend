// src/components/products/ProductCard.jsx
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { toggleWishlist } from '../../store/wishlistSlice';
import { FaHeart, FaRegHeart, FaShoppingCart, FaEye, FaStar } from 'react-icons/fa';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const [imageError, setImageError] = useState(false);

  // Fallback image if product image fails to load
  const fallbackImage = 'https://via.placeholder.com/300x300/1a2332/67E6FF?text=No+Image';

  const handleImageError = () => {
    setImageError(true);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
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

  return (
    <div className="product-card-modern">
      <div className="product-image-wrapper">
        <img
          src={imageError ? fallbackImage : product.image}
          className="product-image"
          alt={product.name}
          onError={handleImageError}
          loading="lazy"
        />
        
        {/* Category Badge */}
        <span className="product-category-badge">{product.category}</span>
        
        {/* Wishlist Heart Button - Like Home page */}
        <button
          type="button"
          className="wishlist-btn-image"
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWishlisted ? (
            <FaHeart className="wishlist-active" />
          ) : (
            <FaRegHeart />
          )}
        </button>

        {/* Quick Actions Overlay */}
        <div className="product-quick-actions">
          <Link to={`/products/${product.id}`} className="quick-action-btn" aria-label="View details">
            <FaEye />
          </Link>
          <button className="quick-action-btn" onClick={handleAddToCart} aria-label="Add to cart">
            <FaShoppingCart />
          </button>
        </div>
      </div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-name-link">
          <h5 className="product-name">{product.name}</h5>
        </Link>
        
        {/* Description */}
        <p className="product-description">{product.description}</p>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars-container">
            {renderStars(product.rating || 0)}
          </div>
          <span className="rating-count">({product.rating || 0})</span>
        </div>

        <div className="product-footer">
          <span className="product-price">${product.price?.toFixed(2) || '0.00'}</span>
          <div className="product-action-buttons">
            <Link 
              to={`/products/${product.id}`} 
              className="btn-details-custom"
            >
              <FaEye className="me-1" />
              Details
            </Link>
            <button
              type="button"
              className="btn-add-cart"
              onClick={handleAddToCart}
            >
              <FaShoppingCart className="me-1" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;