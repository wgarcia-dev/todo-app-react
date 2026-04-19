import { useState } from "react";
import type { Task } from "@features/tasks/types";

type UseTasksReturn = {
  editingId: string | null;
  editText: string;
  setEditText: (text: string) => void;
  deleteTask: (taskId: string) => void;
  startEditing: (task: Task) => void;
  saveTask: (id: string) => void;
};

type UseTasksProps = {
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export function useTasks({ setTasks }: UseTasksProps): UseTasksReturn {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState<string>("");

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.description);
  };

  const saveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, description: editText } : task,
      ),
    );

    setEditingId(null);
  };

  return {
    editingId,
    editText,
    setEditText,
    deleteTask,
    startEditing,
    saveTask,
  };
}
