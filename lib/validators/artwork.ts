import type { CreateArtworkFormValues } from '@/app/types/types';

export function validateArtwork(values: CreateArtworkFormValues): Record<string, string> | null {
  const errors: Record<string, string> = {};

  if (!values.title.trim()) {
    errors.title = 'Title is required.';
  }

  if (!values.artist.trim()) {
    errors.artist = 'Artist is required.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  }

  if (!values.location.trim()) {
    errors.location = 'Location is required.';
  }

  if (!values.category.trim()) {
    errors.medium = 'Medium is required.';
  }

  if (values.category !== 'other' && !values.subtype.trim()) {
    errors.subtype = 'Subtype is required.';
  }

  if (values.category === 'other' && !values.customMedium.trim()) {
    errors.medium = 'Custom medium is required.';
  }

  if (!values.image.trim()) {
    errors.image = 'Image URL is required.';
  } else {
    try {
      new URL(values.image);
    } catch {
      errors.image = 'Enter a valid image URL.';
    }
  }

  return Object.keys(errors).length > 0 ? errors : null;
}
