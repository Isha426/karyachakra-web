
import { useState, useEffect } from 'react';

import TaskContext from './taskContext';
import { tasks as initialTasks } from '../utils/mockData';

const STORAGE_KEY = 'karyachakra_tasks';

function loadTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks);

      if (Array.isArray(parsedTasks)) {
        return parsedTasks;
      }
    }
  } catch (error) {
    console.error('Unable to load tasks:', error);
  }

  return initialTasks;
}

export default function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
      );
    } catch (error) {
      console.error('Unable to save tasks:', error);
    }
  }, [tasks]);

  function addTask(taskData) {
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      status: 'Pending',
      createdByMe: true,
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) => [
      newTask,
      ...previousTasks,
    ]);

    return newTask;
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask }}>
      {children}
    </TaskContext.Provider>
  );
}
