import type { BlueprintData, UserBlueprintData } from "../types/BlueprintType";
import API_BASE_URL from "./api";

//GET ALL BLUEPRINTS
export const GetBlueprintsAsync = async (
  token: string,
): Promise<BlueprintData[]> => {
  const response = await fetch(`${API_BASE_URL}/api/blueprint`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch blueprints");
  }

  return response.json();
};

//GET BLUEPRINT BY ID
export const GetBlueprintAsync = async (
  token: string,
  blueprintId: number,
): Promise<BlueprintData> => {
  const response = await fetch(`${API_BASE_URL}/api/blueprint/${blueprintId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch blueprint with id: ${blueprintId} `);
  }

  return response.json();
};

//GET USER BLUEPRINTS
export const GetUserBlueprintsAsync = async (
  token: string,
): Promise<UserBlueprintData[]> => {
  const response = await fetch(`${API_BASE_URL}/api/blueprint/owned`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch user blueprints`);
  }

  return response.json();
};

//GET USER BLUEPRINT WITH ID
export const GetUserBlueprintAsync = async (
  token: string,
  blueprintId: number,
): Promise<UserBlueprintData> => {
  const response = await fetch(
    `${API_BASE_URL}/api/blueprint/owned/${blueprintId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch user blueprint with id: ${blueprintId}`);
  }

  return response.json();
};

//PURCHASE BLUEPRINT
export const PurchaseBlueprintAsync = async (
  token: string,
  blueprintId: number,
): Promise<UserBlueprintData> => {
  const response = await fetch(
    `${API_BASE_URL}/api/blueprint/${blueprintId}/purchase`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to purchase user blueprints`);
  }

  return response.json();
};

//CREATE BLUEPRINT (ADMIN ONLY)
export const CreateBlueprintAsync = async (
  token: string,
  blueprintData: BlueprintData,
): Promise<BlueprintData> => {
  const response = await fetch(`${API_BASE_URL}/api/blueprint/create`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blueprintData),
  });
  if (!response.ok) {
    throw new Error(`Failed to create blueprint`);
  }

  return response.json();
};

//REMOVE BLUEPRINT (ADMIN ONLY)
export const DeleteBlueprintAsync = async (
  token: string,
  blueprintId: number,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/blueprint/${blueprintId}/remove`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to delete blueprint`);
  }
};

//PATCH BLUEPRINT (ADMIN ONLY)
export const PatchBlueprintAsync = async (
  token: string,
  blueprintId: number,
  blueprintData: BlueprintData,
): Promise<void> => {
  const patchOps = [
    {
      op: "replace",
      path: "/name",
      value: blueprintData.name,
    },
    {
      op: "replace",
      path: "/description",
      value: blueprintData.description,
    },
    {
      op: "replace",
      path: "/priceInMinutes",
      value: blueprintData.priceInMinutes,
    },
  ];

  const response = await fetch(`${API_BASE_URL}/api/blueprint/${blueprintId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json-patch+json",
    },
    body: JSON.stringify(patchOps),
  });

  if (!response.ok) {
    throw new Error("Failed to update blueprint");
  }
};
