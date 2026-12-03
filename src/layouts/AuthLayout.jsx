
import { Outlet } from 'react-router-dom';

import '../styles/auth.css';

function AuthLayout() {
  return (
    <main className="auth-layout">

      <div className="auth-background-decoration" />

      <div className="auth-container">

        <div className="auth-brand">

          <div className="auth-logo">
            K
          </div>

          <h1>KaryaChakra</h1>

          <p>Manage your work effortlessly.</p>

        </div>

        <div className="auth-card">
          <Outlet />
        </div>

        <footer className="auth-footer">
          KaryaChakra Web · Demo Version
        </footer>

      </div>

    </main>
  );
}

export default AuthLayout;
