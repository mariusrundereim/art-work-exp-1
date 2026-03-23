"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  CreateArtworkFormValues,
  CreateArtworkPayload,
} from "@/app/types/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { createArtwork } from "@/lib/api/artworks";
import { validateArtwork } from "@/lib/validators/artwork";
import ArtworkFormField from "./ArtworkFormField";

type MediumSubtype = {
  id: string;
  name: string;
};

type MediumType = {
  id: string;
  name: string;
  subtypes: MediumSubtype[];
};

type FormErrors = Partial<
  Record<keyof CreateArtworkFormValues | "form" | "medium", string>
>;

const currentYear = new Date().getFullYear();
const years = Array.from(
  { length: 101 },
  (_, index) => currentYear - 50 + index,
);

const initialFormState: CreateArtworkFormValues = {
  title: "",
  artist: "",
  year: currentYear,
  category: "",
  subtype: "",
  customMedium: "",
  description: "",
  location: "",
  image: "",
};

function buildMediumValue(values: CreateArtworkFormValues): string {
  if (values.category === "other") {
    return values.customMedium.trim();
  }

  return `${values.category}:${values.subtype}`;
}

function buildArtworkPayload(
  values: CreateArtworkFormValues,
): CreateArtworkPayload {
  const title = values.title.trim();

  return {
    title,
    artist: values.artist.trim(),
    year: values.year,
    medium: buildMediumValue(values),
    description: values.description.trim(),
    location: values.location.trim(),
    image: {
      url: values.image.trim(),
      alt: `${title} artwork image`,
    },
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

        if (isMounted) {
          setMediums(data);
        }
      } catch {
        if (isMounted) {
          setMediums([]);
        }
      }
    }

    void loadMediums();

    return () => {
      isMounted = false;
    };
  }, []);

  const preview = useMemo(() => form.image.trim() || null, [form.image]);
  const selectedCategory = mediums.find(
    (medium) => medium.id === form.category,
  );

  function handleChange<Key extends keyof CreateArtworkFormValues>(
    name: Key,
    value: CreateArtworkFormValues[Key],
  ) {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
      form: undefined,
    }));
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
      const payload = buildArtworkPayload(form);
      await createArtwork(payload);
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
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <ArtworkFormField label="Title" error={errors.title}>
        <Input
          name="title"
          value={form.title}
          onChange={(event) => handleChange("title", event.target.value)}
          aria-invalid={Boolean(errors.title)}
        />
      </ArtworkFormField>

      <ArtworkFormField label="Artist" error={errors.artist}>
        <Input
          name="artist"
          value={form.artist}
          onChange={(event) => handleChange("artist", event.target.value)}
          aria-invalid={Boolean(errors.artist)}
        />
      </ArtworkFormField>

      <ArtworkFormField label="Year">
        <select
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          value={form.year}
          onChange={(event) => handleChange("year", Number(event.target.value))}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </ArtworkFormField>

      <ArtworkFormField label="Medium" error={errors.medium}>
        <select
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          value={form.category}
          onChange={(event) => {
            handleChange("category", event.target.value);
            handleChange("subtype", "");
          }}
        >
          <option value="">Select category</option>
          {mediums.map((medium) => (
            <option key={medium.id} value={medium.id}>
              {medium.name}
            </option>
          ))}
          <option value="other">Other</option>
        </select>
      </ArtworkFormField>

      {selectedCategory ? (
        <ArtworkFormField label="Subtype" error={errors.subtype}>
          <select
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            value={form.subtype}
            onChange={(event) => handleChange("subtype", event.target.value)}
          >
            <option value="">Select subtype</option>
            {selectedCategory.subtypes.map((subtype) => (
              <option key={subtype.id} value={subtype.id}>
                {subtype.name}
              </option>
            ))}
          </select>
        </ArtworkFormField>
      ) : null}

      {form.category === "other" ? (
        <ArtworkFormField label="Custom medium" error={errors.medium}>
          <Input
            name="customMedium"
            value={form.customMedium}
            onChange={(event) =>
              handleChange("customMedium", event.target.value)
            }
            aria-invalid={Boolean(errors.medium)}
          />
        </ArtworkFormField>
      ) : null}

      <ArtworkFormField label="Image URL" error={errors.image}>
        <Input
          name="image"
          value={form.image}
          onChange={(event) => handleChange("image", event.target.value)}
          aria-invalid={Boolean(errors.image)}
        />
      </ArtworkFormField>

      {preview ? (
        <img
          src={preview}
          alt="Artwork preview"
          className="h-48 w-full rounded-xl border border-slate-200 object-cover"
        />
      ) : null}

      <ArtworkFormField label="Description" error={errors.description}>
        <textarea
          className="min-h-32 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          value={form.description}
          onChange={(event) => handleChange("description", event.target.value)}
          aria-invalid={Boolean(errors.description)}
        />
      </ArtworkFormField>

      <ArtworkFormField label="Location" error={errors.location}>
        <Input
          name="location"
          value={form.location}
          onChange={(event) => handleChange("location", event.target.value)}
          aria-invalid={Boolean(errors.location)}
        />
      </ArtworkFormField>

      {errors.form ? (
        <p className="text-sm text-red-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Artwork"}
      </Button>
    </form>
  );
}
