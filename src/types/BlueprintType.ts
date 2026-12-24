export type BlueprintData = {
  id: number;
  name: string;
  description: string | null;
  priceInMinutes: number;
};

export type UserBlueprintData = {
  id: number;
  blueprintId: number;
  name: string;
  unlockedAt: string;
};
