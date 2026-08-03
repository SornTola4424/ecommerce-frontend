import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../store/cartSlice'
import { toggleWishlist } from '../../store/wishlistSlice'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const wishlistItems = useSelector((state) => state.wishlist.items)
  const isWishlisted = wishlistItems.some((item) => item.id === product.id)

  return (
    <div className="card product-card shadow-sm h-100">
      <div className="position-relative overflow-hidden">
        <img src={product.image} className="product-image" alt={product.name} />
        <div className="product-overlay">
          <div className="overlay-actions">
            <Link to={`/products/${product.id}`} className="btn btn-sm btn-light">
              View
            </Link>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => dispatch(addToCart(product))}
            >
              Add
            </button>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-white position-absolute top-0 end-0 m-3 rounded-circle shadow-sm"
          onClick={() => dispatch(toggleWishlist(product))}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
        </button>
      </div>
      <div className="card-body d-flex flex-column">
        <span className="badge badge-soft mb-2 align-self-start">{product.category}</span>
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted-custom flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            <span className="h5 mb-0">${product.price.toFixed(2)}</span>
          </div>
          <div className="btn-group" role="group">
            <Link to={`/products/${product.id}`} className="btn btn-outline-primary btn-sm">
              Details
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => dispatch(addToCart(product))}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
