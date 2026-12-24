export type Task = {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string | null;
  sortOrder: number;
};

export type TaskStatus = "ToDo" | "InProgress" | "Completed";

export type UpdateTaskData = {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
};

export type CreateTaskData = {
  title: string;
  description: string | null;
  status: TaskStatus;
  sortOrder: number;
};
