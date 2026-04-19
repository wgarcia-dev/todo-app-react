import { useCallback } from "react";
import type { Task } from "@features/tasks/types";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

type UseDragAndDropProps = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

type UseDragAndDropReturn = {
  DndContextComponent: React.FC<{ children: React.ReactNode }>;
  SortableContextComponent: React.FC<{ children: React.ReactNode }>;
  handleDragEnd: (event: DragEndEvent) => void;
};

export function useDragAndDrop({
  tasks,
  setTasks,
}: UseDragAndDropProps): UseDragAndDropReturn {
  // Configurar sensores de interacción
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Manejar el final del drag
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (over && active.id !== over.id) {
        const oldIndex = tasks.findIndex((task) => task.id === active.id);
        const newIndex = tasks.findIndex((task) => task.id === over.id);

        if (oldIndex !== -1 && newIndex !== -1) {
          setTasks((prev) => arrayMove(prev, oldIndex, newIndex));
        }
      }
    },
    [tasks, setTasks],
  );

  // Componente wrapper del contexto DnD
  const DndContextComponent: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      {children}
    </DndContext>
  );

  // Componente wrapper del contexto sortable
  const SortableContextComponent: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => (
    <SortableContext
      items={tasks.map((t) => t.id)}
      strategy={verticalListSortingStrategy}
    >
      {children}
    </SortableContext>
  );

  return {
    DndContextComponent,
    SortableContextComponent,
    handleDragEnd,
  };
}
