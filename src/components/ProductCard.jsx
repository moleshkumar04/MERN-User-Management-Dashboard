import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import '../styles/products.css';

const ProductCard = ({ product }) => {
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    setAdding(true);
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: '#13132b',
        color: '#f8fafc',
        border: '1px solid rgba(124,58,237,0.3)',
        borderRadius: '12px',
        fontFamily: 'Poppins, sans-serif',
        fontSize: '0.85rem',
      },
      iconTheme: { primary: '#7c3aed', secondary: '#fff' }
    });
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/products/${product._id}`} className="product-card__link">
        {/* Image */}
        <div className="product-card__img-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="product-card__img"
            loading="lazy"
          />
          {/* Badges */}
          <div className="product-card__badges">
            {product.badge && (
              <span className="product-card__badge product-card__badge--main">
                {product.badge}
              </span>
            )}
            {discount && (
              <span className="product-card__badge product-card__badge--discount">
                -{discount}%
              </span>
            )}
          </div>

          {/* Actions overlay */}
          <div className="product-card__actions">
            <motion.button
              className={`product-card__action-btn ${wished ? 'product-card__action-btn--wished' : ''}`}
              onClick={(e) => { e.preventDefault(); setWished(!wished); }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiHeart size={16} fill={wished ? '#ec4899' : 'none'} color={wished ? '#ec4899' : 'currentColor'} />
            </motion.button>
            <Link to={`/products/${product._id}`} onClick={e => e.stopPropagation()}>
              <motion.button
                className="product-card__action-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiEye size={16} />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="product-card__info">
          <span className="product-card__category">{product.category}</span>
          <h3 className="product-card__name">{product.name}</h3>

          <div className="product-card__rating">
            <FiStar size={13} fill="#f59e0b" color="#f59e0b" />
            <span className="product-card__rating-val">{product.rating}</span>
            <span className="product-card__reviews">({product.reviews})</span>
          </div>

          <div className="product-card__bottom">
            <div className="product-card__price-wrap">
              <span className="product-card__price">${product.price}</span>
              {product.originalPrice && (
                <span className="product-card__original">${product.originalPrice}</span>
              )}
            </div>
            <motion.button
              className={`product-card__cart-btn ${adding ? 'adding' : ''}`}
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiShoppingCart size={15} />
              {adding ? 'Adding...' : 'Add'}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;