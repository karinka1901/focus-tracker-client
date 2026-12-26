export type BuiltItemType = {
  id: number;
  userBlueprintid: number;
  itemStatus: ItemStatus;
  completedAt: string | null;
  isPlaced: boolean;
};

export type CreateBuiltItemType = {
  userBlueprintid: number;
};

export type ItemStatus = "NotStarted" | "InProgress" | "Completed" | "Damaged";
