import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  type = 'button',
  icon,
  style = {}
}) => {
  const styles = {
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 600,
      borderRadius: '12px',
      border: 'none',
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled ? 0.5 : 1,
      letterSpacing: '0.02em',
      ...style,
    },
    primary: {
      background: 'linear-gradient(135deg, #7c3aed 0%, #9d65f5 100%)',
      color: '#ffffff',
      boxShadow: '0 4px 20px rgba(124, 58, 237, 0.4)',
    },
    secondary: {
      background: 'transparent',
      color: '#f8fafc',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
    },
    gold: {
      background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      color: '#0a0a1a',
      boxShadow: '0 4px 20px rgba(245, 158, 11, 0.4)',
    },
    danger: {
      background: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      color: '#ffffff',
      boxShadow: '0 4px 20px rgba(239, 68, 68, 0.3)',
    },
    ghost: {
      background: 'rgba(255, 255, 255, 0.05)',
      color: '#94a3b8',
      border: '1px solid rgba(255, 255, 255, 0.08)',
    },
    sm: { padding: '8px 18px', fontSize: '0.8rem' },
    md: { padding: '12px 28px', fontSize: '0.9rem' },
    lg: { padding: '16px 40px', fontSize: '1rem' },
    xl: { padding: '20px 52px', fontSize: '1.1rem' },
  };

  return (
    <motion.button
      type={type}
      onClick={!disabled && !loading ? onClick : undefined}
      disabled={disabled || loading}
      style={{ ...styles.button, ...styles[variant], ...styles[size] }}
      whileHover={!disabled && !loading ? { scale: 1.03, y: -2 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
    >
      {loading ? (
        <span style={{
          width: '16px', height: '16px',
          border: '2px solid rgba(255,255,255,0.3)',
          borderTopColor: '#fff',
          borderRadius: '50%',
          display: 'inline-block',
          animation: 'spin 0.7s linear infinite'
        }} />
      ) : icon}
      {loading ? 'Loading...' : children}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </motion.button>
  );
};

export default Button;