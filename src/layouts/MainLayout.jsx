
import { Outlet } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

import '../styles/layout.css';

function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="main-container">
        <Navbar />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
