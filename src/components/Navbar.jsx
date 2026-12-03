
import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import {
  Bell,
  MessageSquare,
  CircleUserRound,
  LogOut,
} from 'lucide-react';

import useAuth from '../context/useAuth';

const pageTitles = {
  '/': 'Home',
  '/tasks': 'Tasks',
  '/tasks/new': 'Create Task',
  '/chats': 'Chats',
  '/menu': 'Menu',
  '/premium': 'Premium',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
};

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const { logout } = useAuth();

  const pageTitle =
    pageTitles[location.pathname] || 'KaryaChakra';

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>{pageTitle}</h2>
      </div>

      <div className="navbar-actions">

        <Link
          to="/notifications"
          className="navbar-icon"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell size={22} />
        </Link>

        <Link
          to="/chats"
          className="navbar-icon"
          title="Chats"
          aria-label="Chats"
        >
          <MessageSquare size={22} />
        </Link>

        <Link
          to="/profile"
          className="navbar-icon"
          title="Profile"
          aria-label="Profile"
        >
          <CircleUserRound size={24} />
        </Link>

        <button
          type="button"
          className="navbar-logout-button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </header>
  );
}

export default Navbar;
