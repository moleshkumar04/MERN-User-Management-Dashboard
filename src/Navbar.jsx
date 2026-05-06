import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiSearch, FiUser, FiMenu, FiX, FiHeart, FiPackage } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Collections', path: '/products?category=featured' },
    { label: 'About', path: '/about' },
  ];

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="navbar__inner container">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <motion.div whileHover={{ scale: 1.05 }} className="navbar__logo-text">
              <span className="logo-luxe">Luxe</span>
              <span className="logo-shop">Shop</span>
            </motion.div>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div className="navbar__link-underline" layoutId="underline" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Search */}
            <motion.button
              className="navbar__icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiSearch size={20} />
            </motion.button>

            {/* Wishlist */}
            <motion.button
              className="navbar__icon-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiHeart size={20} />
            </motion.button>

            {/* Cart */}
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link to="/cart" className="navbar__icon-btn navbar__cart-btn">
                <FiShoppingCart size={20} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      className="navbar__cart-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            {/* Profile */}
            <div className="navbar__profile" onClick={() => setProfileOpen(!profileOpen)}>
              <motion.button
                className="navbar__icon-btn navbar__profile-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {user ? (
                  <div className="navbar__avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                ) : (
                  <FiUser size={20} />
                )}
              </motion.button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    className="navbar__dropdown"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    {user ? (
                      <>
                        <div className="dropdown__header">
                          <div className="dropdown__avatar">{user.name?.charAt(0).toUpperCase()}</div>
                          <div>
                            <p className="dropdown__name">{user.name}</p>
                            <p className="dropdown__email">{user.email}</p>
                          </div>
                        </div>
                        <div className="dropdown__divider" />
                        <Link to="/orders" className="dropdown__item">
                          <FiPackage size={15} /> My Orders
                        </Link>
                        <Link to="/wishlist" className="dropdown__item">
                          <FiHeart size={15} /> Wishlist
                        </Link>
                        <div className="dropdown__divider" />
                        <button className="dropdown__item dropdown__item--danger" onClick={logout}>
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" className="dropdown__item">Login</Link>
                        <Link to="/register" className="dropdown__item">Create Account</Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger */}
            <motion.button
              className="navbar__hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="navbar__search"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <form onSubmit={handleSearch} className="navbar__search-form container">
                <FiSearch size={18} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="Search for products, brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="navbar__search-input"
                />
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery('')}>
                    <FiX size={18} color="#94a3b8" />
                  </button>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
          >
            <div className="mobile-menu__inner">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link to={link.path} className="mobile-menu__link">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mobile-menu__divider" />
              {user ? (
                <button className="mobile-menu__link mobile-menu__logout" onClick={logout}>
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="mobile-menu__link">Login</Link>
                  <Link to="/register" className="mobile-menu__link">Register</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;