import blueprintImages from "../../data/blueprintImages";
import type {
  BlueprintData,
  UserBlueprintData,
} from "../../types/BlueprintType";
import "./Blueprint.css";

type BlueprintProps = {
  blueprint: BlueprintData;
  userBlueprint?: UserBlueprintData;
  onPurchase: () => void;
  onSelect: () => void;
};

function Blueprint({
  blueprint,
  userBlueprint,
  onPurchase,
  onSelect,
}: BlueprintProps) {
  const isBpOwned = userBlueprint?.blueprintId === blueprint.id;
  const image = blueprintImages[blueprint.id];

  return (
    <div className="blueprint-card">
      <h3>{blueprint.name}</h3>
      <p>{blueprint.description}</p>
      <img
        src={image ?? "/blueprints/placeholder.png"}
        alt={blueprint.name}
      ></img>
      <p>{blueprint.priceInMinutes} min</p>
      <p>{isBpOwned ? "Owned" : ""}</p>
      <button disabled={isBpOwned} type="button" onClick={onPurchase}>
        Purchase
      </button>
      <button disabled={!isBpOwned} type="button" onClick={onSelect}>
        Select
      </button>
    </div>
  );
}
export default Blueprint;
