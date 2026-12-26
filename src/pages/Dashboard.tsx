import { useEffect, useState } from "react";
import type { Task, TaskStatus, UpdateTaskData } from "../types/Task";
import TaskBoard from "../components/tasks/TaskBoard";
import AddTask from "../components/tasks/AddTask";
import FocusSession from "../components/focus/FocusSession";

import {
  deleteTaskAsync,
  getTasks,
  updateTaskAsync,
  updateTaskOrderAsync,
  updateTaskStatusAsync,
} from "../services/taskService";

import { useAuth } from "../context/AuthContext";
import type { UserProgressData } from "../types/UserProgressType";
import { GetUserProgressAsync } from "../services/userProgressService";
import UserProgress from "../components/progress/UserProgress";
import BlueprintLibrary from "../components/blueprints/BlueprintLibrary";

function Dashboard() {
  const { token, logout, isAdmin } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBlueprint, setSelectedBlueprint] = useState<number | null>(
    null,
  );
  const [isBlueprintLibraryOpen, setIsBlueprintLibraryOpen] = useState(false);

  // Fetch tasks from backend
  useEffect(() => {
    if (!token) {
      setTasks([]);
      return;
    }

    const fetchTasks = async () => {
      setIsLoading(true);

      try {
        const fetchedTasks = await getTasks(token);
        setTasks(fetchedTasks);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, [token]);

  // Change task status
  const handleChangeStatus = async (taskId: number, taskStatus: TaskStatus) => {
    if (!token) return;

    try {
      await updateTaskStatusAsync(taskId, taskStatus, token);
      setTasks(await getTasks(token));
    } catch (error) {
      console.error("Failed to update task status:", error);
    }
  };

  // Task creation
  const handleTaskCreated = (newTask: Task) => {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Delete task
  const handleDeleteTask = async (taskId: number) => {
    if (!token) return;

    try {
      await deleteTaskAsync(taskId, token);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId),
      );
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  // Update task order
  const handleUpdateTaskOrder = async (taskId: number, sortOrder: number) => {
    if (!token) return;

    if (sortOrder <= 0) sortOrder = 0;

    try {
      await updateTaskOrderAsync(taskId, sortOrder, token);
      setTasks(await getTasks(token));
    } catch (error) {
      console.error("Couldn't reorder the task:", error);
    }
  };

  // Handle drag and drop
  const handleTaskDrop = async (
    taskId: number,
    newStatus: TaskStatus,
    newSortOrder: number,
  ) => {
    if (!token) return;

    const task = tasks.find((task) => task.id === taskId);
    if (!task) return;

    try {
      if (task.status !== newStatus) {
        await updateTaskStatusAsync(taskId, newStatus, token);
      }

      await updateTaskOrderAsync(taskId, newSortOrder, token);

      setTasks(await getTasks(token));
    } catch (error) {
      console.error("Failed to persist task movement:", error);
      throw error;
    }
  };

  // Edit task
  const handleTaskEdit = async (updatedTask: UpdateTaskData) => {
    if (!token) return;

    try {
      await updateTaskAsync(updatedTask.id, updatedTask, token);
      setTasks(await getTasks(token));
    } catch (error) {
      console.error("Failed to update task:", error);
      throw error;
    }
  };

  //fetch user progress
  const [userProgress, setUserProgress] = useState<UserProgressData>({
    focusMinutes: 0,
    totalFocusMinutesEarned: 0,
  });
  const refreshUserProgress = async () => {
    if (!token) return;

    try {
      const userData = await GetUserProgressAsync(token);
      setUserProgress(userData);
    } catch (error) {
      console.error("Failed to load user progress", error);
    }
  };

  useEffect(() => {
    if (!token) return;

    refreshUserProgress();
  }, [token]);

  return (
    <div className="app-container">
      <main className="dashboard">
        {/* Left side */}
        <section className="dashboard-left">
          <h1 className="app-title">
            {" "}
            Focus Burrow {isAdmin ? ": Admin" : ""}
          </h1>

          <div className="virtual-room">Virtual room</div>
        </section>

        {/* Right side */}
        <section className="dashboard-right">
          <div className="dashboard-header">
            <h2 className="welcome-title">Time to focus!</h2>

            <div className="account-info">
              <button className="logout-button" type="button" onClick={logout}>
                Log Out
              </button>

              <UserProgress focusMinutes={userProgress?.focusMinutes} />
            </div>
          </div>

          <FocusSession
            onSessionCompleted={refreshUserProgress}
            selectedBlueprintId={selectedBlueprint}
            onOpenBlueprintLibrary={() => setIsBlueprintLibraryOpen(true)}
            onRestoreBlueprint={setSelectedBlueprint}
          />
          {isBlueprintLibraryOpen && (
            <div
              className="blueprint-modal-overlay"
              onClick={() => setIsBlueprintLibraryOpen(false)}
            >
              <div
                className="blueprint-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="blueprint-modal-title"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="close-blueprint-modal"
                  onClick={() => setIsBlueprintLibraryOpen(false)}
                  aria-label="Close blueprint library"
                >
                  ×
                </button>

                <h2 id="blueprint-modal-title">Your Blueprint Collection</h2>
                <p>Choose something for your companion to craft.</p>

                <BlueprintLibrary
                  selectedBlueprintId={selectedBlueprint}
                  onSelectBlueprint={(blueprintId) => {
                    setSelectedBlueprint(blueprintId);
                    setIsBlueprintLibraryOpen(false);
                  }}
                  focusMinutes={userProgress.focusMinutes}
                />
              </div>
            </div>
          )}

          <div className="tasks-section">
            <div className="tasks-header">
              <AddTask tasks={tasks} onTaskCreated={handleTaskCreated} />
            </div>

            {isLoading ? (
              <p>Loading tasks...</p>
            ) : (
              <TaskBoard
                tasks={tasks}
                onChangeStatus={handleChangeStatus}
                onDeleteTask={handleDeleteTask}
                onReorderTask={handleUpdateTaskOrder}
                onTaskDropped={handleTaskDrop}
                onUpdateTask={handleTaskEdit}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
