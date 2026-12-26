import type {
  BuiltItemType,
  CreateBuiltItemType,
} from "../types/BuiltItemType";
import API_BASE_URL from "./api";

//GET BUILT ITEMS
export const GetBuiltItemsAsync = async (
  token: string,
): Promise<BuiltItemType[]> => {
  const response = await fetch(`${API_BASE_URL}/api/builtitem`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch built items");
  }

  return response.json();
};

//GET BUILT ITEM BY ID
export const GetBuiltItemAsync = async (
  token: string,
  itemId: number,
): Promise<BuiltItemType> => {
  const response = await fetch(`${API_BASE_URL}/api/builtitem/${itemId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch built item with id: ${itemId}`);
  }

  return response.json();
};

//CREATE BUILT ITEM
export const CreateBuiltItemAsync = async (
  token: string,
  itemData: CreateBuiltItemType,
): Promise<BuiltItemType> => {
  const response = await fetch(`${API_BASE_URL}/api/builtitem`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(itemData),
  });
  if (!response.ok) {
    throw new Error(`Failed to create an item`);
  }

  return response.json();
};

//PATCH PLACE ITEM
export const PlaceBuiltItemAsync = async (
  token: string,
  itemId: number,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/builtitem/${itemId}/place`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to place built item with id: ${itemId}`);
  }
};

//PATCH REMOVE ITEM
export const RemoveBuiltItemAsync = async (
  token: string,
  itemId: number,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/builtitem/${itemId}/remove`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to remove built item with id: ${itemId}`);
  }
};

//DELETE ITEM
export const DeleteBuiltItemsAsync = async (
  token: string,
  itemId: number,
): Promise<void> => {
  const response = await fetch(
    `${API_BASE_URL}/api/builtitem/${itemId}/delete`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!response.ok) {
    throw new Error("Failed to delete built items");
  }
};
