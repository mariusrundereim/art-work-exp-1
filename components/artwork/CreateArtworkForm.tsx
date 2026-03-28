"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  CreateArtworkFormValues,
  CreateArtworkPayload,
} from "@/app/types/types";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { createArtwork } from "@/lib/api/artworks";
import { validateArtwork } from "@/lib/validators/artwork";
import { getStoredAuth } from "@/lib/storage/auth-storage";

type MediumSubtype = { id: string; name: string };
type MediumType = { id: string; name: string; subtypes: MediumSubtype[] };
type FormErrors = Partial<
  Record<keyof CreateArtworkFormValues | "form" | "medium", string>
>;

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 101 }, (_, i) => currentYear - 50 + i);
const storedAuth = getStoredAuth();

const initialFormState: CreateArtworkFormValues = {
  title: "",
  artist: storedAuth?.user.name ?? "",
  year: currentYear,
  category: "",
  subtype: "",
  customMedium: "",
  description: "",
  location: "",
  image: "",
};

function buildMediumValue(
  values: CreateArtworkFormValues,
  mediums: MediumType[],
): string {
  if (values.category === "other") return values.customMedium.trim();

  const category = mediums.find((m) => m.id === values.category);
  const subtype = category?.subtypes.find((s) => s.id === values.subtype);

  // "3D Render (Digital Art)"
  if (category && subtype) return `${subtype.name} (${category.name})`;

  // Subtype not selected yet — just the category name
  if (category) return category.name;

  // Should never reach here, but safe fallback
  return values.category;
}

function buildArtworkPayload(
  values: CreateArtworkFormValues,
  mediums: MediumType[],
): CreateArtworkPayload {
  const title = values.title.trim();
  return {
    title,
    artist: values.artist.trim(),
    year: values.year,
    medium: buildMediumValue(values, mediums),
    description: values.description.trim(),
    location: values.location.trim(),
    image: { url: values.image.trim(), alt: `${title} artwork image` },
  };
}

export default function CreateArtworkForm() {
  const [mediums, setMediums] = useState<MediumType[]>([]);
  const [form, setForm] = useState<CreateArtworkFormValues>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadMediums() {
      try {
        const response = await fetch("/data/medium-artwork-types.json");
        const data = (await response.json()) as MediumType[];
        if (isMounted) setMediums(data);
      } catch {
        if (isMounted) setMediums([]);
      }
    }
    void loadMediums();
    return () => {
      isMounted = false;
    };
  }, []);

  const preview = useMemo(() => form.image.trim() || null, [form.image]);
  const selectedCategory = mediums.find((m) => m.id === form.category);

  function handleChange<K extends keyof CreateArtworkFormValues>(
    name: K,
    value: CreateArtworkFormValues[K],
  ) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateArtwork(form);
    if (validationErrors) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrors({});
    try {
      await createArtwork(buildArtworkPayload(form, mediums));
      window.location.href = "/artworks";
    } catch (error) {
      setErrors({
        form:
          error instanceof Error ? error.message : "Failed to create artwork.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormField label="Title" htmlFor="title" error={errors.title}>
        <Input
          id="title"
          name="title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
      </FormField>

      <FormField label="Artist" htmlFor="artist" error={errors.artist}>
        <Input
          id="artist"
          name="artist"
          value={form.artist}
          onChange={(e) => handleChange("artist", e.target.value)}
          aria-invalid={Boolean(errors.artist)}
          aria-describedby={errors.artist ? "artist-error" : undefined}
        />
        <p className="text-xs text-slate-400">
          Collaborating? Use "Alice & Bob" or "Studio Name".
        </p>
      </FormField>

      <FormField label="Year" htmlFor="year">
        <Select
          id="year"
          value={form.year}
          onChange={(e) => handleChange("year", Number(e.target.value))}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Medium" htmlFor="category" error={errors.medium}>
        <Select
          id="category"
          value={form.category}
          onChange={(e) => {
            handleChange("category", e.target.value);
            handleChange("subtype", "");
          }}
          aria-invalid={Boolean(errors.medium)}
          aria-describedby={errors.medium ? "category-error" : undefined}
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
        <FormField label="Subtype" htmlFor="subtype" error={errors.subtype}>
          <Select
            id="subtype"
            value={form.subtype}
            onChange={(e) => handleChange("subtype", e.target.value)}
            aria-invalid={Boolean(errors.subtype)}
            aria-describedby={errors.subtype ? "subtype-error" : undefined}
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

      {form.category === "other" && (
        <FormField
          label="Custom medium"
          htmlFor="customMedium"
          error={errors.medium}
        >
          <Input
            id="customMedium"
            name="customMedium"
            value={form.customMedium}
            onChange={(e) => handleChange("customMedium", e.target.value)}
            aria-invalid={Boolean(errors.medium)}
            aria-describedby={errors.medium ? "customMedium-error" : undefined}
          />
        </FormField>
      )}

      <FormField label="Image URL" htmlFor="image" error={errors.image}>
        <Input
          id="image"
          name="image"
          value={form.image}
          onChange={(e) => handleChange("image", e.target.value)}
          aria-invalid={Boolean(errors.image)}
          aria-describedby={errors.image ? "image-error" : undefined}
        />
      </FormField>

      {preview && (
        <img
          src={preview}
          alt="Artwork preview"
          className="h-48 w-full rounded-xl border border-slate-200 object-cover"
        />
      )}

      <FormField
        label="Description"
        htmlFor="description"
        error={errors.description}
      >
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="min-h-32"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "description-error" : undefined
          }
        />
      </FormField>

      <FormField label="Location" htmlFor="location" error={errors.location}>
        <Input
          id="location"
          name="location"
          value={form.location}
          onChange={(e) => handleChange("location", e.target.value)}
          aria-invalid={Boolean(errors.location)}
          aria-describedby={errors.location ? "location-error" : undefined}
        />
      </FormField>

      {errors.form && (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Artwork"}
      </Button>
    </form>
  );
}
