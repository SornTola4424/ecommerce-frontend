import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../store/cartSlice'
import { removeFromWishlist } from '../store/wishlistSlice'

const Wishlist = () => {
  const dispatch = useDispatch()
  const wishlistItems = useSelector((state) => state.wishlist.items)

  if (wishlistItems.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="card rounded-card shadow-soft p-5 mx-auto" style={{ maxWidth: '520px' }}>
          <h2 className="h4 mb-3">Your wishlist is empty</h2>
          <p className="text-muted-custom mb-4">Save products to revisit them later and make smarter purchase decisions.</p>
          <Link to="/products" className="btn btn-primary">
            Start browsing
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Wishlist</h1>
          <p className="text-muted-custom mb-0">Saved products you want to revisit later.</p>
        </div>
      </div>
      <div className="row g-4">
        {wishlistItems.map((item) => (
          <div key={item.id} className="col-12 col-md-6 col-xl-4">
            <div className="card rounded-card shadow-sm h-100">
              <img src={item.image} className="product-image" alt={item.name} />
              <div className="card-body d-flex flex-column">
                <h5>{item.name}</h5>
                <p className="text-muted-custom flex-grow-1">${item.price.toFixed(2)}</p>
                <div className="d-flex gap-2">
                  <button className="btn btn-primary btn-sm flex-grow-1" onClick={() => dispatch(addToCart(item))}>
                    Add to Cart
                  </button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(removeFromWishlist(item.id))}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
