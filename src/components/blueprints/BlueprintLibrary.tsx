import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  CreateBlueprintAsync,
  DeleteBlueprintAsync,
  GetBlueprintsAsync,
  GetUserBlueprintsAsync,
  PatchBlueprintAsync,
  PurchaseBlueprintAsync,
} from "../../services/blueprintService";
import type {
  BlueprintData,
  UserBlueprintData,
} from "../../types/BlueprintType";
import Blueprint from "./Blueprint";
import AdminBlueprintForm from "./AdminBlueprintForm";

type BlueprintLibraryProps = {
  selectedBlueprintId: number | null;
  onSelectBlueprint: (selectedBlueprintId: number) => void;
  focusMinutes: number;
};

function BlueprintLibrary({
  selectedBlueprintId,
  onSelectBlueprint,
  focusMinutes,
}: BlueprintLibraryProps) {
  const { token, isAdmin } = useAuth();
  const [blueprints, setBlueprints] = useState<BlueprintData[]>([]);
  const [userBlueprints, setUserBlueprints] = useState<UserBlueprintData[]>([]);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [editingBlueprint, setEditingBlueprint] =
    useState<BlueprintData | null>(null);

  //FETCH BLUEPRINTS
  useEffect(() => {
    const fetchBlueprints = async () => {
      if (!token) return;

      try {
        const fetchedBp = await GetBlueprintsAsync(token);
        setBlueprints(fetchedBp);
      } catch (error) {
        console.error("Couldnt fetch blueprints", error);
      }
    };
    fetchBlueprints();
  }, [token]);

  //FETCH USER BLUEPRINTS []
  useEffect(() => {
    const fetchUserBlueprints = async () => {
      if (!token) return;

      try {
        const fetchedBp = await GetUserBlueprintsAsync(token);
        setUserBlueprints(fetchedBp);
      } catch (error) {
        console.error("Couldnt fetch user blueprints", error);
      }
    };
    fetchUserBlueprints();
  }, [token]);

  //PURCHASE LOGIC
  const handlePurchaseBlueprint = async (blueprintId: number) => {
    if (!token) return;
    try {
      const purchasedBp = await PurchaseBlueprintAsync(token, blueprintId);
      setUserBlueprints((prev) => [...prev, purchasedBp]);
    } catch (error) {
      console.error("Blueprint purchase failed", error);
    }
  };

  //CREATE BLUEPRINT
  const handleBlueprintCreate = async (blueprintData: BlueprintData) => {
    if (!token) return;
    try {
      const createdBp = await CreateBlueprintAsync(token, blueprintData);
      setBlueprints((prev) => [...prev, createdBp]);
    } catch (error) {
      console.error("Copuldnt create bblueprint", error);
    }
  };

  //ADMIN BP DELETE
  const handleDeleteBp = async (blueprintId: number) => {
    if (!token) return;
    try {
      await DeleteBlueprintAsync(token, blueprintId);
      setBlueprints((prev) => prev.filter((bp) => bp.id !== blueprintId));
    } catch (error) {
      console.error("Failed to delete blueprint", error);
    }
  };

  //ADMIN BP EDIT
  const handleEditBp = async (
    blueprintId: number,
    blueprintData: BlueprintData,
  ) => {
    if (!token) return;
    try {
      await PatchBlueprintAsync(token, blueprintId, blueprintData);

      setBlueprints((prev) =>
        prev.map((bp) =>
          bp.id === blueprintId ? { ...blueprintData, id: blueprintId } : bp,
        ),
      );

      setEditingBlueprint(null);
    } catch (error) {
      console.error("Failed to edit blueprint", error);
    }
  };

  return (
    <div className="blueprint-library">
      <h2>Blueprint Library</h2>

      {isAdmin && (
        <button
          type="button"
          onClick={() => {
            {
              setEditingBlueprint(null);
              setIsCreateFormOpen(true);
            }
          }}
        >
          + Create blueprint
        </button>
      )}

      <div className="blueprint-list">
        {blueprints.map((blueprint) => {
          const userBlueprint = userBlueprints.find(
            (owned) => owned.blueprintId === blueprint.id,
          );

          return (
            <Blueprint
              key={blueprint.id}
              blueprint={blueprint}
              userBlueprint={userBlueprint}
              focusMinutes={focusMinutes}
              onPurchase={() => handlePurchaseBlueprint(blueprint.id)}
              onSelect={() => onSelectBlueprint(blueprint.id)}
              onEdit={() => {
                setEditingBlueprint(blueprint);
                setIsCreateFormOpen(true);
              }}
              onDelete={() => handleDeleteBp(blueprint.id)}
            />
          );
        })}
      </div>

      {isCreateFormOpen && (
        <AdminBlueprintForm
          onClose={() => setIsCreateFormOpen(false)}
          onCreate={
            editingBlueprint
              ? (data) => handleEditBp(editingBlueprint.id, data)
              : handleBlueprintCreate
          }
          initialData={editingBlueprint}
        />
      )}
    </div>
  );
}
export default BlueprintLibrary;
