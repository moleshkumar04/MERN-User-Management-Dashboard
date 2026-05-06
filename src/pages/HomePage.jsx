import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowRight, FiShoppingBag, FiZap, FiShield, FiRefreshCw, FiStar
} from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import '../styles/hero.css';

const MOCK_PRODUCTS = [
  { _id: '1', name: 'Quantum Sneakers Pro', price: 189, originalPrice: 249, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', category: 'Footwear', rating: 4.8, reviews: 342, badge: 'Best Seller' },
  { _id: '2', name: 'AeroLite Wireless Headphones', price: 299, originalPrice: 399, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', category: 'Electronics', rating: 4.9, reviews: 218, badge: 'New' },
  { _id: '3', name: 'Luxe Leather Backpack', price: 159, originalPrice: 220, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', category: 'Bags', rating: 4.7, reviews: 156 },
  { _id: '4', name: 'SmartWatch Ultra Series 5', price: 449, originalPrice: 599, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', category: 'Electronics', rating: 4.9, reviews: 503, badge: 'Hot' },
  { _id: '5', name: 'Performance Running Jacket', price: 129, originalPrice: 180, image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?w=600&q=80', category: 'Apparel', rating: 4.6, reviews: 89 },
  { _id: '6', name: 'Carbon Fiber Sunglasses', price: 89, originalPrice: 130, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', category: 'Accessories', rating: 4.5, reviews: 204 },
  { _id: '7', name: 'Titanium Water Bottle', price: 49, originalPrice: 75, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80', category: 'Accessories', rating: 4.7, reviews: 312 },
  { _id: '8', name: 'Pro Yoga Mat Elite', price: 79, originalPrice: 110, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', category: 'Sports', rating: 4.8, reviews: 175 },
];

const CATEGORIES = [
  { name: 'Electronics', icon: '⚡', color: '#7c3aed', count: '240+ items' },
  { name: 'Footwear', icon: '👟', color: '#ec4899', count: '180+ items' },
  { name: 'Apparel', icon: '👔', color: '#06b6d4', count: '320+ items' },
  { name: 'Bags', icon: '👜', color: '#f59e0b', count: '90+ items' },
  { name: 'Accessories', icon: '💎', color: '#10b981', count: '150+ items' },
  { name: 'Sports', icon: '🏃', color: '#f97316', count: '200+ items' },
];

const FEATURES = [
  { icon: <FiZap size={24} />, title: 'Fast Delivery', desc: 'Free shipping on orders over $50. Same-day delivery available.' },
  { icon: <FiShield size={24} />, title: 'Secure Payment', desc: '256-bit SSL encryption. Your data is always protected.' },
  { icon: <FiRefreshCw size={24} />, title: 'Easy Returns', desc: '30-day hassle-free return policy on all products.' },
  { icon: <FiStar size={24} />, title: 'Premium Quality', desc: 'Curated products from top global brands and creators.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' }
  })
};

const HomePage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__orb hero__orb--3" />
          <div className="hero__grid" />
        </div>

        <div className="container hero__inner">
          <motion.div
            className="hero__content"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.div variants={fadeUp} className="badge">
              <FiZap size={12} /> New Collection 2024
            </motion.div>

            <motion.h1 variants={fadeUp} className="hero__title">
              Shop the
              <span className="hero__title-gradient"> Future </span>
              of Fashion
            </motion.h1>

            <motion.p variants={fadeUp} className="hero__subtitle">
              Discover premium products crafted for those who demand excellence.
              Free shipping. Easy returns. Always authentic.
            </motion.p>

            <motion.div variants={fadeUp} className="hero__actions">
              <Button
                variant="primary"
                size="xl"
                onClick={() => navigate('/products')}
                icon={<FiShoppingBag size={18} />}
              >
                Shop Now
              </Button>
              <Button
                variant="secondary"
                size="xl"
                onClick={() => navigate('/products?category=featured')}
                icon={<FiArrowRight size={18} />}
              >
                Explore Collections
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="hero__stats">
              {[
                { value: '50K+', label: 'Happy Customers' },
                { value: '2K+', label: 'Premium Products' },
                { value: '4.9★', label: 'Average Rating' },
              ].map(stat => (
                <div key={stat.label} className="hero__stat">
                  <span className="hero__stat-value">{stat.value}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="hero__card-float">
              <motion.div
                className="hero__img-wrapper"
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80"
                  alt="Featured Product"
                  className="hero__img"
                  loading="eager"
                />
              </motion.div>
              <div className="hero__tag hero__tag--top">
                <span className="hero__tag-dot" />
                New Arrival
              </div>
              <div className="hero__tag hero__tag--bottom">
                <FiStar size={14} color="#f59e0b" />
                <span>4.9 Rating · 342 Reviews</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero__scroll"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="hero__scroll-wheel" />
        </motion.div>
      </section>

      {/* ── BRANDS ── */}
      <section className="brands">
        <div className="container">
          <p className="brands__label">Trusted by leading brands</p>
          <div className="brands__track">
            {['NIKE', 'APPLE', 'SONY', 'ADIDAS', 'SAMSUNG', 'PUMA', 'LG', 'BOSE'].map((b) => (
              <span key={b} className="brands__item">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="section categories">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="badge">Browse By</div>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Find exactly what you're looking for</p>
          </motion.div>
          <div className="categories__grid">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                className="category-card"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => navigate(`/products?category=${cat.name}`)}
                style={{ '--cat-color': cat.color }}
              >
                <div className="category-card__icon">{cat.icon}</div>
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__count">{cat.count}</p>
                <div className="category-card__arrow"><FiArrowRight size={16} /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="section featured">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="featured__header"
          >
            <div>
              <div className="badge">Hand-picked</div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Our most loved items this season</p>
            </div>
            <Button variant="secondary" size="md" onClick={() => navigate('/products')} icon={<FiArrowRight size={16} />}>
              View All
            </Button>
          </motion.div>

          <div className="products__grid">
            {MOCK_PRODUCTS.map((product, i) => (
              <motion.div
                key={product._id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="promo">
        <div className="container">
          <motion.div
            className="promo__card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="promo__orb" />
            <div className="promo__content">
              <div className="badge">Limited Time</div>
              <h2 className="promo__title">Summer Sale is Live 🔥</h2>
              <p className="promo__subtitle">Get up to 40% off on selected items. Use code <strong>LUXE40</strong></p>
              <Button variant="gold" size="lg" onClick={() => navigate('/products?sale=true')}>
                Grab the Deal
              </Button>
            </div>
            <div className="promo__image">
              <motion.img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80"
                alt="Sale"
                animate={{ rotate: [0, 3, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section features">
        <div className="container">
          <div className="features__grid">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                className="feature-card"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -6 }}
              >
                <div className="feature-card__icon">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;