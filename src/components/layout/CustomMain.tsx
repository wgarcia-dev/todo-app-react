import { useEffect, useState } from "react";
import type { Task } from "@features/tasks/types";
import { Tasks } from "@features/tasks/components/Tasks";
import { AddTask } from "@features/tasks/components/AddTask";

export function CustomMain() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const localStorageTasks = localStorage.getItem("tasks");
    return localStorageTasks ? JSON.parse(localStorageTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <main className="px-4 py-3 flex flex-col gap-5">
      <Tasks tasks={tasks} setTasks={setTasks} />
      <AddTask tasks={tasks} setTasks={setTasks} />
    </main>
  );
}
