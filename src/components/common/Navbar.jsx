// src/components/common/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { categories } from "../../api/mockData";
import { logout } from "../../store/authSlice";

import {
  FaHeart,
  FaShoppingCart,
  FaSearch,
  FaUser,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

import "../../style/navbar.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const dropdownRef = useRef(null);

  const { totalQuantity } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const wishlistCount = useSelector(
    (state) => state.wishlist.items.length
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    navigate(`/products?search=${encodeURIComponent(query.trim())}`);

    setQuery("");
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top custom-navbar ${
        isScrolled ? "navbar-scroll" : ""
      }`}
    >
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center"
          to="/"
        >
          <span className="logo-icon"></span>
          <span className="logo-text">E Shop</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          onClick={() =>
            setIsMobileMenuOpen(!isMobileMenuOpen)
          }
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div
          className={`collapse navbar-collapse ${
            isMobileMenuOpen ? "show" : ""
          }`}
        >
          {/* Left Nav Links */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/"
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/products"
              >
                Products
              </NavLink>
            </li>

            {/* Categories Dropdown */}
            <li
              className="nav-item dropdown"
              ref={dropdownRef}
            >
              <button
                className="nav-link dropdown-toggle border-0 bg-transparent"
                onClick={() =>
                  setIsCategoriesOpen(
                    !isCategoriesOpen
                  )
                }
              >
                Categories
                <FaChevronDown
                  className={`ms-1 ${
                    isCategoriesOpen
                      ? "rotate"
                      : ""
                  }`}
                />
              </button>

              <ul
                className={`dropdown-menu dropdown-menu-dark ${
                  isCategoriesOpen
                    ? "show"
                    : ""
                }`}
              >
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      className="dropdown-item"
                      to={`/products?category=${encodeURIComponent(
                        cat
                      )}`}
                      onClick={() => {
                        setIsCategoriesOpen(
                          false
                        );
                        setIsMobileMenuOpen(
                          false
                        );
                      }}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/wishlist"
              >
                Wishlist
              </NavLink>
            </li>
          </ul>

          {/* Search Form */}
          <form
            className="search-form"
            onSubmit={handleSearch}
          >
            <div className="search-box">
              <input
                type="search"
                placeholder="Search products..."
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
              />
              <button>
                <FaSearch />
              </button>
            </div>
          </form>

          {/* Right Icons & Auth */}
          <div className="navbar-icons">
            <Link
              to="/wishlist"
              className="icon-btn"
            >
              <FaHeart />
              {wishlistCount > 0 && (
                <span className="badge bg-danger">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="icon-btn"
            >
              <FaShoppingCart />
              {totalQuantity > 0 && (
                <span className="badge bg-cyan">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  className="btn btn-cyan rounded-pill"
                >
                  <FaUser className="me-2" />
                  {user.name?.split(" ")[0]}
                </Link>

                <button
                  className="btn btn-danger rounded-pill"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-cyan rounded-pill"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn btn-cyan rounded-pill"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;