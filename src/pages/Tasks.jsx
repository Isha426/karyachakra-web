
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Plus,
  ClipboardList,
} from 'lucide-react';

import TaskCard from '../components/TaskCard';
import useTasks from '../context/useTasks';

import '../styles/tasks.css';

const statusTabs = [
  'Pending',
  'Created',
  'Completed',
  'Reviewed',
];

const taskFilters = [
  'Assigned to me',
  'Urgent',
  'High',
];

function Tasks() {
  const { tasks } = useTasks();
  const [search, setSearch] = useState('');
  const [activeStatus, setActiveStatus] = useState('Pending');
  const [activeFilter, setActiveFilter] = useState('');

  const filteredTasks = tasks.filter((task) => {
    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm) ||
      task.team.toLowerCase().includes(searchTerm);

    const matchesStatus =
  activeStatus === 'Created'
    ? task.createdByMe === true
    : task.status === activeStatus;

    const matchesFilter =
      activeFilter === '' ||
      (activeFilter === 'Assigned to me'
        ? task.assignedToMe
        : task.priority === activeFilter);

    return matchesSearch && matchesStatus && matchesFilter;
  });

  function handleFilter(filter) {
    setActiveFilter((previous) =>
      previous === filter ? '' : filter
    );
  }

  function resetFilters() {
    setSearch('');
    setActiveFilter('');
    setActiveStatus('Pending');
  }

  return (
    <div className="tasks-page">

      <div className="tasks-page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="text-muted">
            Manage and track your daily tasks.
          </p>
        </div>

        <Link
          to="/tasks/new"
          className="primary-button new-task-button"
        >
          <Plus size={18} />
          New Task
        </Link>
      </div>

      <div className="task-search">
        <Search size={20} />

        <input
          type="search"
          placeholder="Search tasks..."
          aria-label="Search tasks"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="task-filters">
        {taskFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            className={`task-filter ${
              activeFilter === filter ? 'active' : ''
            } ${filter.toLowerCase().replaceAll(' ', '-')}`}
            onClick={() => handleFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="task-tabs">
        {statusTabs.map((status) => (
          <button
            key={status}
            type="button"
            aria-pressed={activeStatus === status}
            className={`task-tab ${
              activeStatus === status ? 'active' : ''
            }`}
            onClick={() => setActiveStatus(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="task-results-header">
        <h2>{activeStatus} Tasks</h2>

        <span className="text-muted">
          {filteredTasks.length}{' '}
          {filteredTasks.length === 1 ? 'task' : 'tasks'} found
        </span>
      </div>

      {filteredTasks.length > 0 ? (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="card empty-tasks">
          <ClipboardList size={48} />

          <h3>No tasks found</h3>

          <p className="text-muted">
            There are no tasks matching your selection.
          </p>

          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}

export default Tasks;
