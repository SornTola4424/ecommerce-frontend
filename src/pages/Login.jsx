// src/pages/Login.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/apiService';
import { setUser } from '../store/authSlice';
import { FaEnvelope, FaLock, FaArrowRight, FaGoogle, FaFacebook, FaGithub } from 'react-icons/fa';
import toast from 'react-hot-toast';
import '../style/auth.css';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await authApi.login(formData.email, formData.password);
      dispatch(setUser({ user: result.user, token: result.token }));
      toast.success('Welcome back! 🎉');
      navigate('/');
    } catch (error) {
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    toast.success(`Connecting to ${provider}...`);
    // Add social login logic here
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            {/* Header */}
            <div className="auth-header">
              <div className="auth-logo">
                <span className="logo-icon">✦</span>
                <span className="logo-text">ShopEasy</span>
              </div>
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">
                Sign in to manage your orders, wishlist, and checkout faster.
              </p>
            </div>

            {/* Social Login */}
            <div className="social-login">
              <button 
                className="social-btn google"
                onClick={() => handleSocialLogin('Google')}
              >
                <FaGoogle />
                Continue with Google
              </button>
              <button 
                className="social-btn facebook"
                onClick={() => handleSocialLogin('Facebook')}
              >
                <FaFacebook />
                Continue with Facebook
              </button>
              <button 
                className="social-btn github"
                onClick={() => handleSocialLogin('GitHub')}
              >
                <FaGithub />
                Continue with GitHub
              </button>
            </div>

            <div className="auth-divider">
              <span>or continue with email</span>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="form-label-group">
                  <label className="form-label">Password</label>
                  <Link to="/forgot-password" className="forgot-link">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Enter your password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <FaArrowRight className="ms-2" />
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register" className="auth-link">
                  Create Account
                  <FaArrowRight className="ms-1" />
                </Link>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="demo-credentials">
              <p className="demo-title">Demo Credentials</p>
              <div className="demo-info">
                <span className="demo-label">Email:</span>
                <span className="demo-value">demo@shopeasy.com</span>
              </div>
              <div className="demo-info">
                <span className="demo-label">Password:</span>
                <span className="demo-value">password123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;