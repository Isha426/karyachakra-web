
import { NavLink } from 'react-router-dom';
import {
  Home,
  FileText,
  MessageSquare,
  Menu,
  Gem,
  Plus,
} from 'lucide-react';

const menuItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Task', path: '/tasks', icon: FileText },
  { name: 'Chats', path: '/chats', icon: MessageSquare },
  { name: 'Menu', path: '/menu', icon: Menu },
  { name: 'Premium', path: '/premium', icon: Gem },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">K</div>
        <h2>KaryaChakra</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">WORKSPACE</p>

        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}

        <NavLink
          to="/tasks/new"
          className="primary-button new-task-button"
        >
          <Plus size={20} />
          <span>New Task</span>
        </NavLink>
      </div>

      <div className="sidebar-footer">
        <p>KaryaChakra Web</p>
        <small>Version 1.0.0</small>
      </div>
    </aside>
  );
}

export default Sidebar;
