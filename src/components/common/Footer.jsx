const Footer = () => (
  <footer className="footer-section py-5">
    <div className="container">
      <div className="row gy-4">
        <div className="col-md-4">
          <h5 className="text-white mb-3">ShopEasy</h5>
          <p className="text-muted-custom">
            A modern ecommerce frontend with catalog browsing, wishlist support, fast cart checkout, and order tracking.
          </p>
        </div>

        <div className="col-md-2">
          <h6 className="text-white">Company</h6>
          <ul className="list-unstyled text-muted-custom">
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>

        <div className="col-md-3">
          <h6 className="text-white">Support</h6>
          <ul className="list-unstyled text-muted-custom">
            <li>Help Center</li>
            <li>Shipping</li>
            <li>Returns</li>
          </ul>
        </div>

        <div className="col-md-3">
          <h6 className="text-white">Stay in touch</h6>
          <p className="text-muted-custom">Subscribe for new arrivals, offers, and exclusive deals.</p>
          <form className="d-flex gap-2">
            <input type="email" className="form-control" placeholder="Your email" />
            <button className="btn btn-primary" type="button">Subscribe</button>
          </form>
        </div>
      </div>

      <hr className="my-4 border-secondary" />
      <div className="d-flex flex-column flex-md-row justify-content-between text-muted-custom small">
        <span>© {new Date().getFullYear()} ShopEasy. All rights reserved.</span>
        <span>Designed for modern ecommerce deployment.</span>
      </div>
    </div>
  </footer>
)

export default Footer
