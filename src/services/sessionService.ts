import API_BASE_URL from "./api";
import type {
  FocusSessionData,
  CreateFocusSessionData,
} from "../types/FocusSessionType";

//GET SESSION
export const getFocusSessionAsync = async (
  sessionId: number,
  token: string,
): Promise<FocusSessionData> => {
  const response = await fetch(
    `${API_BASE_URL}/api/focussession/${sessionId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error("Failed to fetch session");
  }

  return response.json();
};

//GET ACTIVE SESSION
export const getActiveFocusSessionAsync = async (
  token: string,
  tabId: string,
): Promise<FocusSessionData | null> => {
  const response = await fetch(
    `${API_BASE_URL}/api/focussession/active-session?tabId=${encodeURIComponent(tabId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (response.status === 204) return null;
  if (!response.ok) {
    throw new Error("Failed to fetch active session");
  }

  return response.json();
};

//CREATE SESSION
export const createFocusSessionAsync = async (
  sessionData: CreateFocusSessionData,
  token: string,
): Promise<FocusSessionData> => {
  const response = await fetch(`${API_BASE_URL}/api/focussession/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sessionData),
  });
  if (!response.ok) throw new Error("Failed to create a new session");

  return response.json();
};

//DELETE/END SESSION
export const deleteFocusSessionAsync = async (token: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/api/focussession/end-session`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error("Failed to end the session");
};

//Abandon session
export const abandonFocusSessionAsync = async (
  token: string,
): Promise<FocusSessionData> => {
  const response = await fetch(
    `${API_BASE_URL}/api/focussession/abandon-session`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) throw new Error("Failed to abandon the session");
  return response.json();
};

//Complete Session
export const completeFocusSessionAsync = async (
  token: string,
): Promise<FocusSessionData> => {
  const response = await fetch(
    `${API_BASE_URL}/api/focussession/complete-session`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) throw new Error("Failed to complete the session");
  return response.json();
};
