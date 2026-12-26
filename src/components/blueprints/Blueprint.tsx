import { useAuth } from "../../context/AuthContext";
import { blueprintImages } from "../../data/blueprintImages";
import type {
  BlueprintData,
  UserBlueprintData,
} from "../../types/BlueprintType";
import "./Blueprint.css";

type BlueprintProps = {
  blueprint: BlueprintData;
  userBlueprint?: UserBlueprintData;
  focusMinutes: number;
  onPurchase: () => void;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

function Blueprint({
  blueprint,
  userBlueprint,
  focusMinutes,
  onPurchase,
  onSelect,
  onEdit,
  onDelete,
}: BlueprintProps) {
  const isBpOwned = userBlueprint?.blueprintId === blueprint.id;

  const imageKey = blueprint.name
    .toLowerCase()
    .replaceAll(" ", "-")
    .replace("_item", "");
  const image = blueprintImages[imageKey];
  // console.log(imageKey);

  const { isAdmin } = useAuth();

  const canAfford = focusMinutes >= blueprint.priceInMinutes;

  return (
    <div className="blueprint-card">
      {isAdmin && (
        <div className="blueprint-admin-actions">
          <button type="button">
            <img src="/edit.png" alt="Edit" onClick={onEdit} />
          </button>
          <button type="button">
            <img src="/delete.png" alt="Delete" onClick={onDelete} />
          </button>
        </div>
      )}

      <h3>{blueprint.name}</h3>

      <img src={image ?? "/blueprints/placeholder.png"} alt={blueprint.name} />

      <p className="blueprint-description">{blueprint.description}</p>

      {isBpOwned ? (
        "Owned"
      ) : (
        <span className="blueprint-price">
          {blueprint.priceInMinutes}
          <img src="/acorn_brown.png" alt="Focus Minutes" />
        </span>
      )}
      {!isBpOwned ? (
        <button disabled={!canAfford} type="button" onClick={onPurchase}>
          {" "}
          Buy
        </button>
      ) : (
        <button type="button" onClick={onSelect}>
          {" "}
          Craft
        </button>
      )}
    </div>
  );
}
export default Blueprint;
