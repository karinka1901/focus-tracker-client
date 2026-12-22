import API_BASE_URL from "./api";
import type {
  CreateTaskData,
  Task,
  TaskStatus,
  UpdateTaskData,
} from "../types/Task";

//GET TASKS
export const getTasks = async (token: string): Promise<Task[]> => {
  const response = await fetch(`${API_BASE_URL}/api/TaskItems/tasks`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
};

//CREATE TASK
export const createTaskAsync = async (
  taskData: CreateTaskData,
  token: string,
): Promise<Task> => {
  const response = await fetch(`${API_BASE_URL}/api/TaskItems`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) throw new Error("Failed to create a new task");

  return response.json();
};

//DELETE
export const deleteTaskAsync = async (
  taskId: number,
  token: string,
): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/api/TaskItems/${taskId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete the task");
  }
};

//PATCH STATUS
export const updateTaskStatusAsync = async (
  taskId: number,
  taskStatus: TaskStatus,
  token: string,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/TaskItems/${taskId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: taskStatus }),
    },
  );
  if (!response.ok) {
    throw new Error("Failed to update tasks statu");
  }
};

//PATCH TASK ORDER
export const updateTaskOrderAsync = async (
  taskId: number,
  taskOrder: number,
  token: string,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/TaskItems/${taskId}/sortOrder`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ sortOrder: taskOrder }),
    },
  );
  if (!response.ok) {
    throw new Error("Failed to update task order");
  }
};

//PUT EDIT TASK
export const updateTaskAsync = async (
  taskId: number,
  updatedTask: UpdateTaskData,
  token: string,
): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/api/TaskItems/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updatedTask),
  });
  if (!response.ok) {
    throw new Error("Failed to edit task");
  }
};

//[HttpPut("{taskId:int}")]
// public async Task<ActionResult> PutTask([FromRoute] int taskId, [FromBody] UpdateTaskDto dto)
// {
//     var result = await taskItemService.UpdateTaskAsync(taskId, dto);
//     return ToActionResult(result);
//}
