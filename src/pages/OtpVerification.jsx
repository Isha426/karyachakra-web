
import { useState } from 'react';

import {
  Link,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import {
  ShieldCheck,
  ArrowLeft,
  Info,
} from 'lucide-react';

import useAuth from '../context/useAuth';

import {
  demoCredentials,
} from '../services/authService';

function OtpVerification() {
  const navigate = useNavigate();

  const {
    pendingMobile,
    login,
    isAuthenticated,
  } = useAuth();

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  function handleOtpChange(event) {
    const value = event.target.value
      .replace(/\D/g, '')
      .slice(0, 6);

    setOtp(value);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError('');

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a 6-digit OTP.');
      return;
    }

    const result = login(otp);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate('/', { replace: true });
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!pendingMobile) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="otp-page">

      <Link
        to="/login"
        className="auth-back-link"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>

      <div className="otp-icon">
        <ShieldCheck size={34} />
      </div>

      <div className="auth-heading">

        <h2>Verify OTP</h2>

        <p>
          Enter the demo verification code
          for +91 {pendingMobile}.
        </p>

      </div>

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="auth-form-group">

          <label htmlFor="otp">
            Verification Code
          </label>

          <input
            id="otp"
            className={`otp-input ${
              error ? 'auth-input-error' : ''
            }`}
            type="text"
            inputMode="numeric"
            placeholder="000000"
            value={otp}
            onChange={handleOtpChange}
            maxLength={6}
            autoComplete="off"
            required
            aria-invalid={Boolean(error)}
          />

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
          <ShieldCheck size={19} />
          Verify & Login
        </button>

      </form>

      <div className="demo-credentials">

        <div className="demo-heading">
          <Info size={18} />
          <h3>Demo Verification</h3>
        </div>

        <p>
          Use OTP: <strong>
            {demoCredentials.otp}
          </strong>
        </p>

        <small>
          This is a simulated login.
          No SMS has been sent.
        </small>

      </div>

    </div>
  );
}

export default OtpVerification;
