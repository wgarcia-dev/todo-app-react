import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import type { Task } from "@features/tasks/types";

type SortableTaskItemProps = {
  task: Task;
  isEditing: boolean;
  editText: string;
  onEditTextChange: (text: string) => void;
  onStartEditing: () => void;
  onSaveEditing: () => void;
  onToggleComplete: () => void;
  onDeleteTask: () => void;
};

export function SortableTaskItem({
  task,
  isEditing,
  editText,
  onEditTextChange,
  onStartEditing,
  onSaveEditing,
  onToggleComplete,
  onDeleteTask,
}: SortableTaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-purple-v3 w-full p-4 flex justify-between items-center rounded-md transition-all ${
        isDragging
          ? "shadow-lg ring-2 ring-purple-400 scale-105"
          : "shadow-md hover:shadow-lg"
      }`}
      {...attributes}
    >
      <div
        className="flex items-center gap-4 text-white font-semibold tracking-widest flex-1"
        {...listeners}
      >
        <input
          type="checkbox"
          style={{
            transform: "scale(1.8)",
          }}
          checked={task.isComplete}
          onChange={onToggleComplete}
          aria-label={`Marcar tarea "${task.description}" como ${task.isComplete ? "incompleta" : "completa"}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        />

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => onEditTextChange(e.target.value)}
            onBlur={onSaveEditing}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter") onSaveEditing();
              if (e.key === "Escape") onSaveEditing();
            }}
            autoFocus
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            aria-label="Editar tarea"
            className="flex-1 px-3 py-2 rounded font-normal"
            placeholder="Editar tarea..."
          />
        ) : (
          <span
            className={`flex-1 cursor-text select-none ${task.isComplete ? "line-through opacity-60" : ""}`}
            onDoubleClick={onStartEditing}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                onStartEditing();
              }
            }}
            aria-label={`${task.description} ${task.isComplete ? "(completada)" : ""}`}
          >
            {task.description}
          </span>
        )}
      </div>

      <div className="flex gap-4 pointer-events-auto">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onStartEditing();
          }}
          className="p-1 rounded hover:bg-purple-400 transition-colors shrink-0"
          aria-label={`Editar tarea: ${task.description}`}
        >
          <PencilSquareIcon className="w-8 text-blue-600 hover:text-blue-500 transition-colors" />
        </button>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onDeleteTask();
          }}
          className="p-1 rounded hover:bg-purple-400 transition-colors shrink-0"
          aria-label={`Eliminar tarea: ${task.description}`}
        >
          <TrashIcon className="w-8 text-red-500 hover:text-red-400 transition-colors" />
        </button>
      </div>
    </div>
  );
}
