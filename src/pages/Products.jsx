import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productApi } from '../api/apiService'
import { categories } from '../api/mockData'
import ProductCard from '../components/products/ProductCard'
import { FaFilter, FaSearch } from 'react-icons/fa'
import Loader from '../components/common/Loader.jsx'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ category: 'All', search: '', sort: 'newest' })
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 })
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    const category = searchParams.get('category') || 'All'
    const search = searchParams.get('search') || ''
    const sort = searchParams.get('sort') || 'newest'
    const page = parseInt(searchParams.get('page') || '1', 10)

    setFilters({ category, search, sort })
    fetchProducts({ category, search, sort, page })
  }, [searchParams])

  const fetchProducts = async ({ category, search, sort, page }) => {
    setLoading(true)
    try {
      const result = await productApi.getProducts({ category, search, sort, page, limit: 12 })
      setProducts(result.data)
      setPagination({ page: result.page, totalPages: result.totalPages })
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateQuery = (nextFilters) => {
    const params = {}
    if (nextFilters.category && nextFilters.category !== 'All') {
      params.category = nextFilters.category
    }
    if (nextFilters.search?.trim()) {
      params.search = nextFilters.search.trim()
    }
    if (nextFilters.sort && nextFilters.sort !== 'newest') {
      params.sort = nextFilters.sort
    }
    params.page = 1
    setSearchParams(params)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    updateQuery(filters)
  }

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const handlePage = (pageNumber) => {
    const params = Object.fromEntries([...searchParams])
    params.page = pageNumber
    setSearchParams(params)
  }

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
        <div>
          <h1 className="h3">Browse Products</h1>
          <p className="text-muted-custom mb-0">Find the best items, filter by categories, and compare the latest deals.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <span className="badge badge-soft py-2 px-3">Category: {filters.category}</span>
          <span className="badge badge-soft py-2 px-3">Sort: {filters.sort.replace('-', ' ')}</span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-3">
          <div className="card rounded-card shadow-soft p-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <FaFilter className="text-primary" />
              <h5 className="mb-0">Refine search</h5>
            </div>

            <form onSubmit={handleSearch} className="mb-4">
              <div className="mb-3">
                <label className="form-label">Search</label>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search products"
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                  />
                  <button className="btn btn-primary" type="submit">
                    <FaSearch />
                  </button>
                </div>
              </div>
            </form>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={filters.category}
                onChange={(e) => {
                  handleChange('category', e.target.value)
                  updateQuery({ ...filters, category: e.target.value })
                }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Sort by</label>
              <select
                className="form-select"
                value={filters.sort}
                onChange={(e) => {
                  handleChange('sort', e.target.value)
                  updateQuery({ ...filters, sort: e.target.value })
                }}
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="col-lg-9">
          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="row g-4">
                {products.map((product) => (
                  <div key={product.id} className="col-12 col-md-6 col-xl-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              <nav className="mt-4" aria-label="Product pagination">
                <ul className="pagination justify-content-center">
                  {Array.from({ length: pagination.totalPages }, (_, index) => (
                    <li key={index} className={`page-item ${pagination.page === index + 1 ? 'active' : ''}`}>
                      <button className="page-link" type="button" onClick={() => handlePage(index + 1)}>
                        {index + 1}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products
