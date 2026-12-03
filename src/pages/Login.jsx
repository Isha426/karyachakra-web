
import { useState } from 'react';

import {
  Navigate,
  useNavigate,
} from 'react-router-dom';

import {
  Smartphone,
  ArrowRight,
} from 'lucide-react';

import useAuth from '../context/useAuth';

import {
  demoCredentials,
} from '../services/authService';

function Login() {
  const navigate = useNavigate();

  const {
    sendOtp,
    isAuthenticated,
  } = useAuth();

  const [mobile, setMobile] = useState(
    demoCredentials.mobile
  );

  const [error, setError] = useState('');

  function handleMobileChange(event) {
    const value = event.target.value
      .replace(/\D/g, '')
      .slice(0, 10);

    setMobile(value);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError('');

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError(
        'Please enter a valid 10-digit mobile number.'
      );

      return;
    }

    const result = sendOtp(mobile);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate('/verify-otp');
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">

      <div className="auth-heading">

        <h2>Welcome Back</h2>

        <p>
          Login to access your workspace.
        </p>

      </div>

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="auth-form-group">

          <label htmlFor="mobile">
            Mobile Number
          </label>

          <div
            className={`auth-mobile-input ${
              error ? 'auth-input-error' : ''
            }`}
          >

            <span className="country-code">
              +91
            </span>

            <input
              id="mobile"
              type="tel"
              inputMode="numeric"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={handleMobileChange}
              maxLength={10}
              autoComplete="off"
              required
              aria-invalid={Boolean(error)}
            />

            <Smartphone size={19} />

          </div>

          {error && (
            <p
              className="auth-error"
              role="alert"
            >
              {error}
            </p>
          )}

        </div>

        <button
          type="submit"
          className="auth-submit-button"
        >
          Continue
          <ArrowRight size={19} />
        </button>

      </form>

    </div>
  );
}

export default Login;
