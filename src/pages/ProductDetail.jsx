import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { productApi } from '../api/apiService'
import { addToCart } from '../store/cartSlice'
import { toggleWishlist } from '../store/wishlistSlice'
import Loader from '../components/common/Loader.jsx'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'

const ProductDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const wishlistItems = useSelector((state) => state.wishlist.items)
  const isWishlisted = wishlistItems.some((item) => item.id === id)
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      setError(null)

      try {
        const item = await productApi.getProductById(id)
        setProduct(item)
        const relatedProducts = await productApi.getRelatedProducts(item.category, item.id)
        setRelated(relatedProducts)
      } catch (err) {
        setError(err.message || 'Product not found')
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (loading) return <Loader />
  if (error) {
    return (
      <div className="text-center py-5">
        <p className="text-danger">{error}</p>
      </div>
    )
  }
  if (!product) return null

  return (
    <div className="container">
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="card product-card shadow-sm">
            <img src={product.image} className="product-image product-detail-image" alt={product.name} />
            <div className="card-body">
              <span className="badge badge-soft mb-3">{product.category}</span>
              <h2 className="card-title">{product.name}</h2>
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="h4 text-primary mb-0">${product.price.toFixed(2)}</span>
                {product.originalPrice && <span className="text-muted text-decoration-line-through">${product.originalPrice.toFixed(2)}</span>}
              </div>
              <div className="mb-3 d-flex gap-2 align-items-center">
                <FaStar className="text-warning" />
                <span>{product.rating} · {product.reviews} reviews</span>
              </div>
              <p className="text-muted-custom">{product.description}</p>
              <div className="d-flex gap-3 flex-wrap mt-4">
                <button className="btn btn-primary btn-lg" onClick={() => dispatch(addToCart(product))}>
                  Add to Cart
                </button>
                <button className="btn btn-outline-primary btn-lg" onClick={() => dispatch(toggleWishlist(product))}>
                  {isWishlisted ? <FaHeart className="me-2 text-danger" /> : <FaRegHeart className="me-2" />}
                  {isWishlisted ? 'Saved' : 'Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card rounded-card shadow-soft p-4 h-100">
            <h5 className="mb-4">Product details</h5>
            <ul className="list-unstyled text-muted-custom lh-lg">
              {Object.entries(product.specifications || {}).map(([key, value]) => (
                <li key={key} className="mb-2">
                  <span className="fw-semibold text-dark">{key.replace(/([A-Z])/g, ' $1')}:</span> {value}
                </li>
              ))}
              <li className="mb-2">
                <span className="fw-semibold text-dark">Stock:</span> {product.stock}
              </li>
              <li>
                <span className="fw-semibold text-dark">Free shipping:</span> Available on orders over $99
              </li>
            </ul>
          </div>

          <div className="card rounded-card shadow-soft p-4 mt-4">
            <h5 className="mb-4">Related products</h5>
            <div className="row g-3">
              {related.length === 0 ? (
                <div className="col-12 text-muted-custom">No related products available.</div>
              ) : (
                related.map((item) => (
                  <div key={item.id} className="col-12">
                    <Link to={`/products/${item.id}`} className="text-decoration-none text-dark">
                      <div className="d-flex gap-3 align-items-center">
                        <img src={item.image} alt={item.name} className="rounded-3" style={{ width: '70px', height: '70px', objectFit: 'cover' }} />
                        <div>
                          <p className="mb-1 fw-semibold">{item.name}</p>
                          <p className="mb-0 text-muted-custom">${item.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
