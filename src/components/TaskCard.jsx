
import {
  CalendarDays,
  FileText,
  Flag,
} from 'lucide-react';

function TaskCard({ task }) {
  const priorityClass = task.priority.toLowerCase();

  const formattedDate = new Date(
    `${task.dueDate}T00:00:00`
  ).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className={`task-card ${priorityClass}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <FileText size={19} />
      </div>

      <div className="task-date">
        <CalendarDays size={16} />
        <span>{formattedDate}</span>
      </div>

      <p>Team : {task.team}</p>

      <div className="task-card-footer">
        <p>Assigned by : {task.assignedBy}</p>

        <Flag
          size={19}
          className={`priority-flag ${priorityClass}`}
          aria-label={`${task.priority} priority`}
        />
      </div>
    </article>
  );
}

export default TaskCard;
