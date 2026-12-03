
import { Link } from 'react-router-dom';

import {
  Sparkles,
  Zap,
  ChevronRight,
  MessageSquare,
  ListChecks,
  Users,
} from 'lucide-react';

import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';

import {
  currentUser,
  teams,
} from '../utils/mockData';

import useTasks from '../context/useTasks';

import '../styles/dashboard.css';

function Dashboard() {
  const { tasks } = useTasks();

  const now = new Date();
  const hour = now.getHours();

  const greeting =
    hour < 12
      ? 'Good Morning'
      : hour < 17
        ? 'Good Afternoon'
        : 'Good Evening';

  const today = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  const ongoingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  );

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  );

  const assignedTasks = ongoingTasks.filter(
    (task) => task.assignedToMe
  );

  const urgentTask = ongoingTasks.find(
    (task) => task.priority === 'Urgent'
  );

  return (
    <div className="dashboard">

      {/* Greeting banner */}

      <section className="greeting-banner">
        <div>
          <p className="greeting-label">
            {greeting}
          </p>

          <h1>{currentUser.name}</h1>

          <p>Let's make today productive.</p>
        </div>

        <div className="greeting-date">
          <p>{today}</p>

          <p>
            {ongoingTasks.length} tasks in progress
          </p>
        </div>
      </section>

      {/* Task statistics */}

      <section className="card weekly-section">
        <div className="section-heading">
          <Sparkles size={21} />
          <h2>This Week</h2>
        </div>

        <div className="stats-grid">
          <StatsCard
            title="On Going Task"
            count={ongoingTasks.length}
            color="var(--ongoing)"
          />

          <StatsCard
            title="Task Completed"
            count={completedTasks.length}
            color="var(--completed)"
          />
        </div>
      </section>

      {/* Urgent task */}

      {urgentTask && (
        <Link
          to="/tasks"
          className="urgent-task-banner"
        >
          <div className="urgent-icon">
            <Zap size={28} />
          </div>

          <div className="urgent-task-details">
            <small>DO THIS NEXT</small>

            <h3>{urgentTask.title}</h3>

            <p>
              {new Date(
                `${urgentTask.dueDate}T23:59:59`
              ) < now
                ? 'Overdue task'
                : 'Urgent task'}
            </p>
          </div>

          <ChevronRight size={26} />
        </Link>
      )}

      <div className="dashboard-bottom-grid">

        {/* Team chats */}

        <section className="card chats-section">
          <div className="section-header">
            <div className="section-heading">
              <MessageSquare size={21} />
              <h2>Chats</h2>
            </div>

            <Link
              to="/chats"
              className="view-all"
            >
              View all
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="team-list">
            {teams.map((team) => (
              <Link
                to="/chats"
                className="team-item"
                key={team.id}
              >
                <div
                  className="team-avatar"
                  style={{
                    backgroundColor: team.color,
                    color: team.iconColor,
                  }}
                >
                  <Users size={25} />
                </div>

                <span>{team.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Assigned tasks */}

        <section className="card assigned-section">
          <div className="section-header">
            <div className="section-heading">
              <ListChecks size={22} />
              <h2>Assigned Task</h2>
            </div>

            <Link
              to="/tasks"
              className="view-all"
            >
              View all
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="assigned-task-list">
            {assignedTasks.length > 0 ? (
              assignedTasks
                .slice(0, 3)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                  />
                ))
            ) : (
              <p className="text-muted">
                No assigned tasks.
              </p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
