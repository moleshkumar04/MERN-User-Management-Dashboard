import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiArrowLeft, FiShoppingBag, FiTag, FiTruck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import '../styles/cart.css';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <motion.div
          className="cart-empty__inner"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="cart-empty__icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Start shopping!</p>
          <Button variant="primary" size="lg" onClick={() => navigate('/products')} icon={<FiShoppingBag size={18} />}>
            Browse Products
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <motion.div
          className="cart-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/products" className="cart-page__back">
            <FiArrowLeft size={16} /> Continue Shopping
          </Link>
          <h1 className="section-title">Shopping Cart
            <span className="cart-page__count"> ({cartItems.length} items)</span>
          </h1>
        </motion.div>

        <div className="cart-page__grid">
          {/* Items */}
          <div className="cart-page__items">
            <AnimatePresence>
              {cartItems.map((item, i) => (
                <motion.div
                  key={item._id}
                  className="cart-item"
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, height: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link to={`/products/${item._id}`}>
                    <img src={item.image} alt={item.name} className="cart-item__img" loading="lazy" />
                  </Link>
                  <div className="cart-item__info">
                    <span className="cart-item__category">{item.category}</span>
                    <h3 className="cart-item__name">{item.name}</h3>
                    <div className="cart-item__bottom">
                      <div className="cart-item__qty">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                      </div>
                      <span className="cart-item__price">${(item.price * item.quantity).toFixed(2)}</span>
                      <button
                        className="cart-item__remove"
                        onClick={() => removeFromCart(item._id)}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button className="cart-clear" onClick={clearCart}>
              Clear All Items
            </button>
          </div>

          {/* Summary */}
          <motion.div
            className="cart-summary"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="cart-summary__title">Order Summary</h2>

            {/* Promo */}
            <div className="cart-summary__promo">
              <FiTag size={16} color="#9d65f5" />
              <input type="text" placeholder="Enter promo code" className="promo-input" />
              <button className="promo-apply">Apply</button>
            </div>

            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row">
                <span>
                  <FiTruck size={14} />
                  Shipping
                </span>
                <span className={shipping === 0 ? 'cart-summary__free' : ''}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="cart-summary__row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            {subtotal < 50 && (
              <p className="cart-summary__free-note">
                Add ${(50 - subtotal).toFixed(2)} more for <strong>FREE shipping!</strong>
              </p>
            )}

            <div className="cart-summary__divider" />
            <div className="cart-summary__total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => navigate('/checkout')}
              style={{ marginTop: '24px' }}
            >
              Proceed to Checkout
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={() => navigate('/products')}
              style={{ marginTop: '12px' }}
            >
              Continue Shopping
            </Button>

            <div className="cart-summary__secure">
              🔒 Secure 256-bit SSL encrypted checkout
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;