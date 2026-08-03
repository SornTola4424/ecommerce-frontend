// src/pages/Products.jsx
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productApi } from '../api/apiService';
import { categories } from '../api/mockData';
import ProductCard from '../components/products/ProductCard';
import { FaFilter, FaSearch, FaTimes, FaSlidersH, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Loader from '../components/common/Loader.jsx';
import '../style/products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: 'All', search: '', sort: 'newest' });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const category = searchParams.get('category') || 'All';
    const search = searchParams.get('search') || '';
    const sort = searchParams.get('sort') || 'newest';
    const page = parseInt(searchParams.get('page') || '1', 10);

    setFilters({ category, search, sort });
    fetchProducts({ category, search, sort, page });
  }, [searchParams]);

  const fetchProducts = async ({ category, search, sort, page }) => {
    setLoading(true);
    try {
      const result = await productApi.getProducts({ category, search, sort, page, limit: 12 });
      setProducts(result.data);
      setPagination({ page: result.page, totalPages: result.totalPages });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuery = (nextFilters) => {
    const params = {};
    if (nextFilters.category && nextFilters.category !== 'All') {
      params.category = nextFilters.category;
    }
    if (nextFilters.search?.trim()) {
      params.search = nextFilters.search.trim();
    }
    if (nextFilters.sort && nextFilters.sort !== 'newest') {
      params.sort = nextFilters.sort;
    }
    params.page = 1;
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateQuery(filters);
  };

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handlePage = (pageNumber) => {
    const params = Object.fromEntries([...searchParams]);
    params.page = pageNumber;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setFilters({ category: 'All', search: '', sort: 'newest' });
    setSearchParams({});
    setIsFilterOpen(false);
  };

  const getSortLabel = (sortValue) => {
    const labels = {
      'newest': 'Newest First',
      'price-low': 'Price: Low to High',
      'price-high': 'Price: High to Low',
      'rating': 'Top Rated'
    };
    return labels[sortValue] || 'Newest First';
  };

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="products-header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="products-title">
                Browse <span className="text-cyan">Products</span>
              </h1>
              <p className="products-subtitle">
                Find the best items, filter by categories, and compare the latest deals.
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <div className="products-stats">
                <span className="stats-badge">
                  {products.length} Products
                </span>
                {filters.category !== 'All' && (
                  <span className="stats-badge stats-badge-cyan">
                    {filters.category}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {/* Sidebar - Desktop */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="filter-sidebar">
              <div className="filter-header">
                <FaFilter className="filter-icon" />
                <h5 className="filter-title">Refine Search</h5>
                {(filters.category !== 'All' || filters.search) && (
                  <button className="clear-filters-btn" onClick={clearFilters}>
                    <FaTimes />
                  </button>
                )}
              </div>

              {/* Search */}
              <form onSubmit={handleSearch} className="filter-group">
                <label className="filter-label">Search Products</label>
                <div className="search-input-wrapper">
                  <input
                    type="text"
                    className="filter-search-input"
                    placeholder="Search products..."
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                  />
                  <button type="submit" className="search-submit-btn">
                    <FaSearch />
                  </button>
                </div>
              </form>

              {/* Category */}
              <div className="filter-group">
                <label className="filter-label">Category</label>
                <select
                  className="filter-select"
                  value={filters.category}
                  onChange={(e) => {
                    handleChange('category', e.target.value);
                    updateQuery({ ...filters, category: e.target.value });
                  }}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="filter-group">
                <label className="filter-label">Sort By</label>
                <select
                  className="filter-select"
                  value={filters.sort}
                  onChange={(e) => {
                    handleChange('sort', e.target.value);
                    updateQuery({ ...filters, sort: e.target.value });
                  }}
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {/* Active Filters */}
              {(filters.category !== 'All' || filters.search) && (
                <div className="active-filters">
                  <span className="active-filters-label">Active Filters:</span>
                  {filters.category !== 'All' && (
                    <span className="filter-tag">
                      {filters.category}
                      <button onClick={() => {
                        handleChange('category', 'All');
                        updateQuery({ ...filters, category: 'All' });
                      }}>
                        <FaTimes />
                      </button>
                    </span>
                  )}
                  {filters.search && (
                    <span className="filter-tag">
                      "{filters.search}"
                      <button onClick={() => {
                        handleChange('search', '');
                        updateQuery({ ...filters, search: '' });
                      }}>
                        <FaTimes />
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="col-12 d-lg-none">
            <button
              className="mobile-filter-toggle"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <FaSlidersH />
              Filters
              {(filters.category !== 'All' || filters.search) && (
                <span className="filter-badge">•</span>
              )}
            </button>
          </div>

          {/* Mobile Filter Sidebar */}
          {isFilterOpen && (
            <div className="mobile-filter-overlay">
              <div className="mobile-filter-sidebar">
                <div className="mobile-filter-header">
                  <h5>Filters</h5>
                  <button onClick={() => setIsFilterOpen(false)}>
                    <FaTimes />
                  </button>
                </div>

                <div className="mobile-filter-body">
                  {/* Search */}
                  <form onSubmit={handleSearch} className="filter-group">
                    <label className="filter-label">Search Products</label>
                    <div className="search-input-wrapper">
                      <input
                        type="text"
                        className="filter-search-input"
                        placeholder="Search products..."
                        value={filters.search}
                        onChange={(e) => handleChange('search', e.target.value)}
                      />
                      <button type="submit" className="search-submit-btn">
                        <FaSearch />
                      </button>
                    </div>
                  </form>

                  {/* Category */}
                  <div className="filter-group">
                    <label className="filter-label">Category</label>
                    <select
                      className="filter-select"
                      value={filters.category}
                      onChange={(e) => {
                        handleChange('category', e.target.value);
                        updateQuery({ ...filters, category: e.target.value });
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Sort */}
                  <div className="filter-group">
                    <label className="filter-label">Sort By</label>
                    <select
                      className="filter-select"
                      value={filters.sort}
                      onChange={(e) => {
                        handleChange('sort', e.target.value);
                        updateQuery({ ...filters, sort: e.target.value });
                      }}
                    >
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>

                  <button className="btn btn-cyan w-100 mt-3" onClick={() => setIsFilterOpen(false)}>
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="col-lg-9">
            {/* Sort & Results Info */}
            <div className="products-toolbar">
              <span className="results-info">
                Showing <strong>{products.length}</strong> results
                {filters.category !== 'All' && (
                  <span> in <strong>{filters.category}</strong></span>
                )}
                {filters.search && (
                  <span> for <strong>"{filters.search}"</strong></span>
                )}
              </span>
              <span className="sort-info">
                Sorted by: <strong>{getSortLabel(filters.sort)}</strong>
              </span>
            </div>

            {loading ? (
              <Loader />
            ) : products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h4>No products found</h4>
                <p>Try adjusting your search or filter criteria.</p>
                <button className="btn btn-cyan" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="row g-4">
                  {products.map((product) => (
                    <div key={product.id} className="col-12 col-md-6 col-xl-4">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <nav className="pagination-wrapper" aria-label="Product pagination">
                    <ul className="pagination-custom">
                      <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => handlePage(pagination.page - 1)}
                          disabled={pagination.page === 1}
                        >
                          <FaArrowLeft />
                        </button>
                      </li>
                      {Array.from({ length: pagination.totalPages }, (_, index) => (
                        <li
                          key={index}
                          className={`page-item ${pagination.page === index + 1 ? 'active' : ''}`}
                        >
                          <button
                            className="page-link"
                            onClick={() => handlePage(index + 1)}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${pagination.page === pagination.totalPages ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => handlePage(pagination.page + 1)}
                          disabled={pagination.page === pagination.totalPages}
                        >
                          <FaArrowRight />
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;