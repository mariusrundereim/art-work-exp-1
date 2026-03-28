"use client";
import { useState } from "react";
import type { Artwork } from "@/app/types/types";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

type Props = {
  artwork: Artwork;
  onConfirm: (id: string) => Promise<void>;
  onClose: () => void;
};

export default function DeleteArtworkModal({
  artwork,
  onConfirm,
  onClose,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");
    try {
      await onConfirm(artwork.id);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete artwork.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open onClose={onClose} title="Delete artwork">
      <div className="space-y-4">
        <p className="text-sm text-slate-700">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-900">{artwork.title}</span>?
          This action cannot be undone.
        </p>
        {error && (
          <p className="text-sm text-rose-600" role="alert">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, delete"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
