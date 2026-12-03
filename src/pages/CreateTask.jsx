
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  ArrowLeft,
  Plus,
  Flag,
  ClipboardList,
} from 'lucide-react';

import useTasks from '../context/useTasks';

import {
  currentUser,
  taskTeams,
  employees,
} from '../utils/mockData';

import '../styles/createTask.css';

const initialForm = {
  title: '',
  description: '',
  dueDate: '',
  team: '',
  assignedTo: '',
  priority: 'Normal',
};

const priorities = [
  'Normal',
  'High',
  'Urgent',
];

function CreateTask() {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));
  }

  function handlePriority(priority) {
    setForm((previous) => ({
      ...previous,
      priority,
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = 'Task title is required.';
    }

    if (!form.dueDate) {
      newErrors.dueDate = 'Please select a due date.';
    }

    if (!form.team) {
      newErrors.team = 'Please select a team.';
    }

    if (!form.assignedTo) {
      newErrors.assignedTo = 'Please select an employee.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const selectedEmployee = employees.find(
      (employee) =>
        String(employee.id) === form.assignedTo
    );

    addTask({
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      team: form.team,
      assignedTo: selectedEmployee.name,
      assignedToId: selectedEmployee.id,
      assignedBy: currentUser.name,
      priority: form.priority,
      assignedToMe:
        selectedEmployee.id === currentUser.id,
    });

    navigate('/tasks');
  }

  return (
    <div className="create-task-page">

      <div className="create-task-header">

        <Link
          to="/tasks"
          className="create-task-back"
          aria-label="Back to tasks"
        >
          <ArrowLeft size={22} />
        </Link>

        <div>
          <h1 className="page-title">
            Create New Task
          </h1>

          <p className="text-muted">
            Enter task details and assign responsibilities.
          </p>
        </div>

      </div>

      <div className="card create-task-card">

        <div className="create-form-heading">
          <ClipboardList size={24} />

          <div>
            <h2>Task Details</h2>
            <p className="text-muted">
              Fill in the information below.
            </p>
          </div>
        </div>

        <form
          className="create-task-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <div className="create-form-group">
            <label htmlFor="title">
              Task Title <span>*</span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter task title"
              value={form.title}
              onChange={handleChange}
              maxLength={120}
              required
              aria-invalid={Boolean(errors.title)}
              className={errors.title ? 'input-error' : ''}
            />

            {errors.title && (
              <small className="form-error">
                {errors.title}
              </small>
            )}
          </div>

          <div className="create-form-group">
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              placeholder="Enter task description..."
              rows={5}
              value={form.description}
              onChange={handleChange}
              maxLength={1000}
            />
          </div>

          <div className="create-form-grid">

            <div className="create-form-group">
              <label htmlFor="dueDate">
                Due Date <span>*</span>
              </label>

              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={form.dueDate}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.dueDate)}
                className={
                  errors.dueDate ? 'input-error' : ''
                }
              />

              {errors.dueDate && (
                <small className="form-error">
                  {errors.dueDate}
                </small>
              )}
            </div>

            <div className="create-form-group">
              <label htmlFor="team">
                Team <span>*</span>
              </label>

              <select
                id="team"
                name="team"
                value={form.team}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.team)}
                className={
                  errors.team ? 'input-error' : ''
                }
              >
                <option value="">Select team</option>

                {taskTeams.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>

              {errors.team && (
                <small className="form-error">
                  {errors.team}
                </small>
              )}
            </div>

          </div>

          <div className="create-form-group">
            <label htmlFor="assignedTo">
              Assign To <span>*</span>
            </label>

            <select
              id="assignedTo"
              name="assignedTo"
              value={form.assignedTo}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.assignedTo)}
              className={
                errors.assignedTo ? 'input-error' : ''
              }
            >
              <option value="">
                Select employee
              </option>

              {employees.map((employee) => (
                <option
                  key={employee.id}
                  value={employee.id}
                >
                  {employee.name} - {employee.role}
                </option>
              ))}
            </select>

            {errors.assignedTo && (
              <small className="form-error">
                {errors.assignedTo}
              </small>
            )}
          </div>

          <div className="create-form-group">

            <label>Priority</label>

            <div className="create-priority-options">

              {priorities.map((priority) => (
                <button
                  key={priority}
                  type="button"
                  aria-pressed={
                    form.priority === priority
                  }
                  className={`create-priority-button
                    ${priority.toLowerCase()}
                    ${
                      form.priority === priority
                        ? 'selected'
                        : ''
                    }`}
                  onClick={() =>
                    handlePriority(priority)
                  }
                >
                  <Flag size={17} />
                  {priority}
                </button>
              ))}

            </div>

          </div>

          <div className="create-form-actions">

            <Link
              to="/tasks"
              className="secondary-button"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="primary-button"
            >
              <Plus size={18} />
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateTask;
