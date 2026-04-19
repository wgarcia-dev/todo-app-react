import { useCallback } from "react";
import type { Task } from "@features/tasks/types";
import { useTasks } from "@features/tasks/hooks/useTasks";
import { useDragAndDrop } from "@features/tasks/hooks/useDragAndDrop";
import { SortableTaskItem } from "@features/tasks/components/SortableTaskItem";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export function Tasks({ tasks, setTasks }: Props) {
  const {
    editingId,
    editText,
    setEditText,
    deleteTask,
    startEditing,
    saveTask,
  } = useTasks({ setTasks });

  const { DndContextComponent, SortableContextComponent } = useDragAndDrop({
    tasks,
    setTasks,
  });

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, isComplete: !task.isComplete } : task,
        ),
      );
    },
    [setTasks],
  );

  return (
    <section className="flex flex-col gap-4 w-full max-w-xl mx-auto">
      {tasks.length === 0 && (
        <h2 className="text-center text-xl text-red-500 tracking-wider">
          No hay tareas que coindican, ¡Agrega una!
        </h2>
      )}

      <DndContextComponent>
        <SortableContextComponent>
          <div className="flex flex-col items-start gap-4">
            {tasks.map((task) => (
              <SortableTaskItem
                key={task.id}
                task={task}
                isEditing={editingId === task.id}
                editText={editText}
                onEditTextChange={setEditText}
                onStartEditing={() => startEditing(task)}
                onSaveEditing={() => saveTask(task.id)}
                onToggleComplete={() => toggleTask(task.id)}
                onDeleteTask={() => deleteTask(task.id)}
              />
            ))}
          </div>
        </SortableContextComponent>
      </DndContextComponent>
    </section>
  );
}
