export type FocusSessionData = {
  id: number;
  startedAt: string;
  endedAt: string;
  plannedDurationMinutes: number;
  actualDuration: string | null;
  status: SessionStatus;
  earnedMinutes: number | null;
  blueprintId: number | null;
};

export type CreateFocusSessionData = {
  plannedDurationMinutes: number;
  blueprintId: number | null;
  tabId: string;
};

export type SessionStatus = "Active" | "Completed" | "Abandoned";
