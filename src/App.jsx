
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import CreateTask from './pages/CreateTask';

import './App.css';

function PlaceholderPage({ title }) {
  return (
    <div>
      <h1 className="page-title">{title}</h1>

      <div className="card">
        <p className="text-muted">
          {title} module is under development.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>

          <Route index element={<Dashboard />} />

          <Route
            path="tasks"
            element={<Tasks />}
          />

          <Route
            path="tasks/new"
            element={<CreateTask />}
          />

          <Route
            path="chats"
            element={<PlaceholderPage title="Chats" />}
          />

          <Route
            path="menu"
            element={<PlaceholderPage title="Menu" />}
          />

          <Route
            path="premium"
            element={<PlaceholderPage title="Premium" />}
          />

          <Route
            path="notifications"
            element={<PlaceholderPage title="Notifications" />}
          />

          <Route
            path="profile"
            element={<PlaceholderPage title="Profile" />}
          />

          <Route
            path="*"
            element={<PlaceholderPage title="Page Not Found" />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
