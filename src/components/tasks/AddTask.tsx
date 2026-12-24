import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { createTaskAsync } from "../../services/taskService";
import type { CreateTaskData, Task } from "../../types/Task";
import "./AddTask.css";

type AddTaskProps = {
  tasks: Task[];
  onTaskCreated: (task: Task) => void;
};

function AddTask({ tasks, onTaskCreated }: AddTaskProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const { token } = useAuth();

  const sortOrder =
    Math.max(
      0,
      ...tasks
        .filter((task) => task.status === "ToDo")
        .map((task) => task.sortOrder),
    ) + 1;

  const handleClose = () => {
    setIsOpen(false);
    setTitle("");
    setDescription("");
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token || isSaving) return;

    setIsSaving(true);

    try {
      const taskData: CreateTaskData = {
        title: title.trim(),
        description: description.trim() || null,
        status: "ToDo",
        sortOrder,
      };

      const newTask = await createTaskAsync(taskData, token);

      onTaskCreated(newTask);
      handleClose();
    } catch (error) {
      console.error("Could not create task:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="add-task-trigger"
        onClick={() => setIsOpen(true)}
      >
        + Add Task
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <div
            className="task-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Create a task</h2>

              <button type="button" onClick={handleClose}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Task title</label>

              <input
                id="title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="What needs to be done?"
                required
                maxLength={100}
              />

              <label htmlFor="description">Description</label>

              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Add some details..."
              />

              <div className="modal-actions">
                <button type="button" onClick={handleClose}>
                  Cancel
                </button>

                <button type="submit" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddTask;
