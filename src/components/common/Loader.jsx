// src/components/common/Loader.jsx
import React from 'react';

const Loader = ({ size = 'medium', fullPage = false, text = 'Loading...' }) => {
  const sizeMap = {
    small: '32px',
    medium: '48px',
    large: '64px',
  };

  const spinnerSize = sizeMap[size] || sizeMap.medium;

  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      ...(fullPage && {
        minHeight: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
      }),
    },
    spinner: {
      textAlign: 'center',
    },
    ring: {
      width: spinnerSize,
      height: spinnerSize,
      border: `4px solid rgba(108, 99, 255, 0.1)`,
      borderTopColor: '#6c63ff',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
      margin: '0 auto 1rem',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.spinner}>
        <div style={styles.ring}></div>
        {text && <p style={{ color: '#6c6c8a', fontSize: '0.95rem' }}>{text}</p>}
      </div>
    </div>
  );
};

export default Loader;