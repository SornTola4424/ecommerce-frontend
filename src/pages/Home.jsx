import { Link } from 'react-router-dom'
import { products, categories } from '../api/mockData'

const Home = () => {
  const featuredProducts = products.slice(0, 4)

  return (
    <>
      <section className="hero-banner p-5 p-lg-6 mb-5 shadow-soft">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <p className="text-uppercase text-white fw-semibold mb-3">Elevate your shopping experience</p>
              <h1 className="display-5 fw-bold mb-4">
                Modern ecommerce for ambitious brands and fast-growing stores.
              </h1>
              <p className="lead text-white-75 mb-4">
                Discover curated collections, advanced product discovery, and checkout flows tailored for high-conversion marketplaces.
              </p>
              <Link to="/products" className="btn btn-light btn-lg me-3">
                Browse Catalog
              </Link>
              <Link to="/wishlist" className="btn btn-outline-light btn-lg">
                View Wishlist
              </Link>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              <div className="bg-white bg-opacity-80 rounded-4 p-4 shadow-sm">
                <h5 className="mb-3">Top categories</h5>
                <div className="row g-3">
                  {categories.slice(1, 5).map((category) => (
                    <div key={category} className="col-6">
                      <Link to={`/products?category=${encodeURIComponent(category)}`} className="d-block p-3 rounded-4 bg-light text-decoration-none text-dark h-100">
                        {category}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mb-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
          <div>
            <p className="text-primary text-uppercase fw-semibold mb-2">Featured collections</p>
            <h2 className="fw-bold">Shop what customers love</h2>
          </div>
          <Link to="/products" className="text-primary text-decoration-none">
            See all products
          </Link>
        </div>

        <div className="row g-4">
          {featuredProducts.map((product) => (
            <div key={product.id} className="col-12 col-md-6 col-xl-3">
              <div className="card product-card h-100 shadow-sm">
                <img src={product.image} className="product-image" alt={product.name} />
                <div className="card-body">
                  <span className="badge badge-soft mb-2">{product.category}</span>
                  <h5>{product.name}</h5>
                  <p className="text-muted-custom">{product.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="h5 mb-0">${product.price.toFixed(2)}</span>
                    <Link to={`/products/${product.id}`} className="btn btn-sm btn-primary">
                      Buy now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mb-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card rounded-card shadow-soft p-4 h-100">
              <div className="mb-3 display-6 text-primary">1.2K+</div>
              <h5>Trusted customers</h5>
              <p className="text-muted-custom">We support modern stores with fast discovery, helpful product details, and an easy buy flow.</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card rounded-card shadow-soft p-4 h-100">
              <div className="mb-3 display-6 text-primary">4.9/5</div>
              <h5>Top product experience</h5>
              <p className="text-muted-custom">Crisp product pages, fast filters, and robust checkout make shopping faster for buyers.</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card rounded-card shadow-soft p-4 h-100">
              <div className="mb-3 display-6 text-primary">24/7</div>
              <h5>Support-ready operations</h5>
              <p className="text-muted-custom">Use the store backend or local demo flow to manage orders, wishlist, and customer accounts.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
