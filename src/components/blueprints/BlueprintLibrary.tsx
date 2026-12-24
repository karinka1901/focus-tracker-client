import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  GetBlueprintsAsync,
  GetUserBlueprintsAsync,
  PurchaseBlueprintAsync,
} from "../../services/blueprintService";
import type {
  BlueprintData,
  UserBlueprintData,
} from "../../types/BlueprintType";
import Blueprint from "./Blueprint";

type BlueprintLibraryProps = {
  selectedBlueprintId: number | null;
  onSelectBlueprint: (selectedBlueprintId: number) => void;
};

function BlueprintLibrary({
  selectedBlueprintId,
  onSelectBlueprint,
}: BlueprintLibraryProps) {
  const { token } = useAuth();
  const [blueprints, setBlueprints] = useState<BlueprintData[]>([]);
  const [userBlueprints, setUserBlueprints] = useState<UserBlueprintData[]>([]);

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

  return (
    <div className="blueprint-library">
      <h2>Blueprint Library</h2>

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
              onPurchase={() => handlePurchaseBlueprint(blueprint.id)}
              onSelect={() => onSelectBlueprint(blueprint.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
export default BlueprintLibrary;
