"use client";
import { useState } from "react";
import type { Artwork } from "@/app/types/types";
import type { MediumType, UpdateForm } from "@/app/types/medium";
import { buildMediumValue } from "@/lib/utils/medium-utils";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

type Props = {
  artwork: Artwork;
  form: UpdateForm;
  mediums: MediumType[];
  onFormChange: (patch: Partial<UpdateForm>) => void;
  onSave: (
    id: string,
    payload: ReturnType<typeof buildMediumValue>,
  ) => Promise<void>;
  onClose: () => void;
};

export default function EditArtworkModal({
  artwork,
  form,
  mediums,
  onFormChange,
  onSave,
  onClose,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const selectedCategory = mediums.find((m) => m.id === form.mediumCategory);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const medium = buildMediumValue(
      form.mediumCategory,
      form.mediumSubtype,
      form.mediumCustom,
      mediums,
    );
    setLoading(true);
    setError("");
    try {
      await onSave(artwork.id, medium);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update artwork.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open onClose={onClose} title="Edit artwork">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Title" htmlFor="edit-title">
          <Input
            id="edit-title"
            value={form.title}
            onChange={(e) => onFormChange({ title: e.target.value })}
          />
        </FormField>

        <FormField label="Medium" htmlFor="edit-medium-category">
          <Select
            id="edit-medium-category"
            value={form.mediumCategory}
            onChange={(e) =>
              onFormChange({
                mediumCategory: e.target.value,
                mediumSubtype: "",
                mediumCustom: "",
              })
            }
          >
            <option value="">Select category</option>
            {mediums.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
            <option value="other">Other</option>
          </Select>
        </FormField>

        {selectedCategory && (
          <FormField label="Subtype" htmlFor="edit-medium-subtype">
            <Select
              id="edit-medium-subtype"
              value={form.mediumSubtype}
              onChange={(e) => onFormChange({ mediumSubtype: e.target.value })}
            >
              <option value="">Select subtype</option>
              {selectedCategory.subtypes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </FormField>
        )}

        {form.mediumCategory === "other" && (
          <FormField label="Custom medium" htmlFor="edit-medium-custom">
            <Input
              id="edit-medium-custom"
              value={form.mediumCustom}
              onChange={(e) => onFormChange({ mediumCustom: e.target.value })}
            />
          </FormField>
        )}

        <FormField label="Description" htmlFor="edit-description">
          <Textarea
            id="edit-description"
            value={form.description}
            className="min-h-24"
            onChange={(e) => onFormChange({ description: e.target.value })}
          />
        </FormField>

        <FormField label="Location" htmlFor="edit-location">
          <Input
            id="edit-location"
            value={form.location}
            onChange={(e) => onFormChange({ location: e.target.value })}
          />
        </FormField>

        <FormField label="Image URL" htmlFor="edit-imageUrl">
          <Input
            id="edit-imageUrl"
            value={form.imageUrl}
            onChange={(e) => onFormChange({ imageUrl: e.target.value })}
          />
        </FormField>

        {error && (
          <p className="text-sm text-rose-600" role="alert">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
