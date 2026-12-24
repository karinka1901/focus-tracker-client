import type { UserProgressData } from "../types/UserProgressType";
import API_BASE_URL from "./api";

export const GetUserProgressAsync = async (
  token: string,
): Promise<UserProgressData> => {
  const response = await fetch(`${API_BASE_URL}/api/userprogress`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch user progress");
  }

  return response.json();
};
