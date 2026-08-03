// src/pages/Wishlist.jsx
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../store/cartSlice';
import { removeFromWishlist } from '../store/wishlistSlice';
import { 
  FaHeart, 
  FaShoppingCart, 
  FaTrash, 
  FaArrowRight,
  FaRegHeart,
  FaStar 
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import '../style/wishlist.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart! 🛒`);
  };

  const handleRemoveFromWishlist = (id, name) => {
    dispatch(removeFromWishlist(id));
    toast.success(`${name} removed from wishlist`);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty-page">
        <div className="container">
          <div className="wishlist-empty-container">
            <div className="empty-wishlist-icon">
              <FaRegHeart />
            </div>
            <h2 className="empty-wishlist-title">Your Wishlist is Empty</h2>
            <p className="empty-wishlist-text">
              Save your favorite products to revisit them later.
              <br />
              Start exploring and discover items you'll love!
            </p>
            <Link to="/products" className="btn btn-cyan btn-empty-wishlist">
              Browse Products
              <FaArrowRight className="ms-2" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        {/* Page Header */}
        <div className="wishlist-header">
          <div className="wishlist-header-content">
            <h1 className="wishlist-title">
              <FaHeart className="wishlist-title-icon" />
              My Wishlist
            </h1>
            <p className="wishlist-subtitle">
              You have <strong>{wishlistItems.length}</strong> item{wishlistItems.length > 1 ? 's' : ''} saved
            </p>
          </div>
          <Link to="/products" className="continue-shopping-btn">
            <FaArrowRight className="me-2" />
            Continue Shopping
          </Link>
        </div>

        {/* Wishlist Grid */}
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-item">
              <div className="wishlist-item-image-wrapper">
                <img 
                  src={item.image} 
                  className="wishlist-item-image" 
                  alt={item.name} 
                />
                <span className="wishlist-item-category">{item.category}</span>
                <button 
                  className="wishlist-remove-btn"
                  onClick={() => handleRemoveFromWishlist(item.id, item.name)}
                  aria-label="Remove from wishlist"
                >
                  <FaTrash />
                </button>
              </div>
              
              <div className="wishlist-item-body">
                <Link to={`/products/${item.id}`} className="wishlist-item-name">
                  {item.name}
                </Link>
                <p className="wishlist-item-description">{item.description}</p>
                
                <div className="wishlist-item-rating">
                  <FaStar className="star filled" />
                  <FaStar className="star filled" />
                  <FaStar className="star filled" />
                  <FaStar className="star filled" />
                  <FaStar className="star half" />
                  <span className="rating-count">(4.5)</span>
                </div>

                <div className="wishlist-item-footer">
                  <span className="wishlist-item-price">
                    ${item.price?.toFixed(2) || '0.00'}
                  </span>
                  <button 
                    className="btn-add-to-cart"
                    onClick={() => handleAddToCart(item)}
                  >
                    <FaShoppingCart className="me-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;