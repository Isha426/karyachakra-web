
import { useState } from 'react';

import AuthContext from './authContext.js';

import {
  requestOtp,
  verifyOtp,
  saveSession,
  getSession,
  clearSession,
} from '../services/authService';

function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession);

  const [pendingMobile, setPendingMobile] =
    useState('');

  const isAuthenticated = Boolean(user);

  function sendOtp(mobile) {
    const result = requestOtp(mobile);

    if (result.success) {
      setPendingMobile(mobile);
    }

    return result;
  }

  function login(otp) {
    const result = verifyOtp(
      pendingMobile,
      otp
    );

    if (result.success) {
      try {
        saveSession(result.user);

        setUser(result.user);
        setPendingMobile('');
      } catch {
        return {
          success: false,
          message: 'Unable to save the demo session.',
        };
      }
    }

    return result;
  }

  function logout() {
    clearSession();
    setUser(null);
    setPendingMobile('');
  }

  const value = {
    user,
    isAuthenticated,
    pendingMobile,
    sendOtp,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
