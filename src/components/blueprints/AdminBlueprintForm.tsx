import { useState } from "react";
import type { BlueprintData } from "../../types/BlueprintType";
import "./AdminBlueprintForm.css";

type AdminBlueprintFormType = {
  onClose: () => void;
  onCreate: (blueprintData: BlueprintData) => Promise<void>;
  initialData?: BlueprintData | null;
};

function AdminBlueprintForm({
  onClose,
  onCreate,
  initialData,
}: AdminBlueprintFormType) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [priceInMinutes, setPriceInMinutes] = useState(
    initialData?.priceInMinutes ?? 0,
  );

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const blueprintData: BlueprintData = {
      id: initialData?.id ?? 0,
      name,
      description,
      priceInMinutes,
    };

    await onCreate(blueprintData);
    onClose();
  };

  return (
    <div className="admin-form-overlay">
      <div className="admin-blueprint-form">
        <h3>{initialData ? "Edit blueprint" : "Create a new blueprint"}</h3>

        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <label>
            Price in minutes
            <input
              type="number"
              min="0"
              value={priceInMinutes}
              onChange={(e) => setPriceInMinutes(Number(e.target.value))}
              required
            />
          </label>

          <button type="submit">
            {initialData ? "Save changes" : "Create"}
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminBlueprintForm;
