
import {
  Bell,
  MessageSquare,
  CircleUserRound,
} from 'lucide-react';

import { Link, useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Home',
  '/tasks': 'Task',
  '/tasks/new': 'New Task',
  '/chats': 'Chats',
  '/menu': 'Menu',
  '/premium': 'Premium',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
};

function Navbar() {
  const location = useLocation();

  const title = pageTitles[location.pathname] || 'KaryaChakra';

  return (
    <header className="navbar">
      <div className="navbar-title">
        <h2>{title}</h2>
      </div>

      <div className="navbar-actions">
        <Link
          to="/notifications"
          className="navbar-icon"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </Link>

        <Link
          to="/chats"
          className="navbar-icon"
          title="Chats"
          aria-label="Chats"
        >
          <MessageSquare size={21} />
        </Link>

        <Link
          to="/profile"
          className="navbar-icon"
          title="Profile"
          aria-label="Profile"
        >
          <CircleUserRound size={23} />
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
