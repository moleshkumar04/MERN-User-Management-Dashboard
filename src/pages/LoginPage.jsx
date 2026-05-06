import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiZap } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import toast from 'react-hot-toast';
import '../styles/auth.css';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Min 6 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__bg">
        <div className="auth-page__orb auth-page__orb--1" />
        <div className="auth-page__orb auth-page__orb--2" />
      </div>

      <div className="container auth-page__inner">
        {/* Left Brand Side */}
        <motion.div
          className="auth-brand"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link to="/" className="auth-brand__logo">
            <span className="logo-luxe">Luxe</span><span className="logo-shop">Shop</span>
          </Link>
          <h2 className="auth-brand__title">Welcome back to the <span>future of shopping</span></h2>
          <p className="auth-brand__subtitle">Sign in to access your orders, wishlists, and exclusive deals.</p>
          <div className="auth-brand__features">
            {['50K+ Happy Customers', '2K+ Premium Products', 'Secure Checkout', 'Free Returns'].map(f => (
              <div key={f} className="auth-brand__feature">
                <FiZap size={14} color="#7c3aed" /> {f}
              </div>
            ))}
          </div>
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80"
            alt="Shopping"
            className="auth-brand__img"
          />
        </motion.div>

        {/* Form */}
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="auth-card__header">
            <h1 className="auth-card__title">Sign In</h1>
            <p className="auth-card__subtitle">Don't have an account? <Link to="/register">Create one free</Link></p>
          </div>

          {/* Divider with Social coming here (mock) */}
          <div className="auth-social">
            <button className="auth-social__btn">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width={18} />
              Continue with Google
            </button>
          </div>

          <div className="auth-divider">
            <span />
            <p>or sign in with email</p>
            <span />
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className={`auth-field ${errors.email ? 'auth-field--error' : ''}`}>
              <label>Email Address</label>
              <div className="auth-field__input">
                <FiMail size={16} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: '' })); }}
                />
              </div>
              {errors.email && <span className="auth-field__error">{errors.email}</span>}
            </div>

            <div className={`auth-field ${errors.password ? 'auth-field--error' : ''}`}>
              <label>Password</label>
              <div className="auth-field__input">
                <FiLock size={16} />
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => { setForm(p => ({ ...p, password: e.target.value })); setErrors(p => ({ ...p, password: '' })); }}
                />
                <button type="button" className="auth-field__toggle" onClick={() => setShowPw(!showPw)}>
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <span className="auth-field__error">{errors.password}</span>}
            </div>

            <div className="auth-form__meta">
              <label className="auth-checkbox">
                <input type="checkbox" /> Remember me
              </label>
              <Link to="/forgot-password" className="auth-form__forgot">Forgot password?</Link>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
              Sign In
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;