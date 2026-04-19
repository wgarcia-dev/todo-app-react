import { InputTask } from "@components/ui/InputTask";
import { useState } from "react";
import type { Task } from "@features/tasks/types";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export function AddTask({ tasks, setTasks }: Props) {
  const [description, setDescription] = useState<string>("");
  const addTaskAction = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const descriptionTask = formData.get("description") as string;

    if (tasks.find((task) => task.description === descriptionTask.trim()))
      return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      description: descriptionTask.trim(),
      isComplete: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setDescription("");
  };

  return (
    <section className="flex flex-col gap-4 w-full max-w-xl mx-auto">
      <h2 className="text-white text-3xl text-center tracking-wider font-semibold font-saira-stencil">
        Add a new TODO
      </h2>

      <form onSubmit={addTaskAction} className="flex justify-center gap-4">
        <InputTask
          name="description"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Agrege su task..."
          className="flex-1"
        />

        <button type="submit" className="bg-black text-white px-4">
          Add task
        </button>
      </form>
    </section>
  );
}
