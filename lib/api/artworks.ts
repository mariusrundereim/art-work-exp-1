import type {
  ApiResponse,
  Artwork,
  CreateArtworkPayload,
  UpdateArtworkPayload,
} from "@/app/types/types";
import { NOROFF_API_HEADERS, NOROFF_API_URL } from "@/lib/api/config";
import { fetchJSON } from "@/lib/api/fetch-json";
import { getStoredAuth } from "@/lib/storage/auth-storage";

function getArtworkRequestHeaders(): HeadersInit {
  const storedAuth = getStoredAuth();

  return {
    ...NOROFF_API_HEADERS,
    ...(storedAuth?.accessToken
      ? { Authorization: `Bearer ${storedAuth.accessToken}` }
      : {}),
    ...(storedAuth?.apiKey ? { "X-Noroff-API-Key": storedAuth.apiKey } : {}),
  };
}

const FALLBACK_ARTWORKS: Artwork[] = [
  {
    id: "1",
    title: "Northern Light Echoes",
    artist: "Ingrid Solheim",
    year: 2021,
    medium: "Oil on canvas",
    description:
      "A layered landscape inspired by shifting winter skies and reflections over the fjord.",
    location: "Ålesund Gallery",
    image: {
      url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80",
      alt: "Abstract painting in cool tones",
    },
    created: "2024-01-11T09:00:00.000Z",
    updated: "2024-04-02T12:30:00.000Z",
    owner: {
      name: "Marius Rundereim",
      email: "marius@stud.noroff.no",
      avatar: {
        url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        alt: "Owner avatar",
      },
    },
  },
  {
    id: "2",
    title: "Metropolitan Silence",
    artist: "Jonas Heggli",
    year: 2019,
    medium: "Acrylic on linen",
    description:
      "Soft geometry and muted tones exploring quietness within dense urban spaces.",
    location: "Bergen Modern Space",
    image: {
      url: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=1200&q=80",
      alt: "Large framed painting in a white gallery",
    },
    created: "2024-02-08T08:15:00.000Z",
    updated: "2024-05-18T10:45:00.000Z",
    owner: {
      name: "Emma Dahl",
      email: "emma@stud.noroff.no",
    },
  },
  {
    id: "3",
    title: "Fragments of Summer",
    artist: "Lea Vik",
    year: 2023,
    medium: "Mixed media",
    description:
      "Textured materials and warm colors assembled to capture fleeting memories of late summer.",
    location: "Oslo Art House",
    image: {
      url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80",
      alt: "Colorful modern artwork hanging on a wall",
    },
    created: "2024-03-15T07:20:00.000Z",
    updated: "2024-06-01T14:10:00.000Z",
    owner: {
      name: "Sofia Nilsen",
      email: "sofia@stud.noroff.no",
    },
  },
];

export async function getArtworks(): Promise<Artwork[]> {
  try {
    const response = await fetch(`${NOROFF_API_URL}/artworks`, {
      method: "GET",
      headers: NOROFF_API_HEADERS,
      cache: "no-store",
    });

    if (!response.ok) {
      return FALLBACK_ARTWORKS;
    }

    const result = (await response.json()) as ApiResponse<Artwork[]>;
    return result.data?.length ? result.data : FALLBACK_ARTWORKS;
  } catch {
    return FALLBACK_ARTWORKS;
  }
}

export async function getArtworkById(id: string): Promise<Artwork | null> {
  try {
    const response = await fetch(`${NOROFF_API_URL}/artworks/${id}`, {
      method: "GET",
      headers: NOROFF_API_HEADERS,
      cache: "no-store",
    });

    if (response.ok) {
      const result = (await response.json()) as ApiResponse<Artwork>;
      if (result.data) {
        return result.data;
      }
    }
  } catch {
    // Fall back to local data below.
  }

  return FALLBACK_ARTWORKS.find((artwork) => artwork.id === id) ?? null;
}

export async function createArtwork(
  payload: CreateArtworkPayload,
): Promise<ApiResponse<Artwork>> {
  return fetchJSON<ApiResponse<Artwork>>(`${NOROFF_API_URL}/artworks`, {
    method: "POST",
    headers: getArtworkRequestHeaders(),
    body: JSON.stringify(payload),
  });
}

export async function updateArtwork(
  id: string,
  payload: UpdateArtworkPayload,
): Promise<ApiResponse<Artwork>> {
  return fetchJSON<ApiResponse<Artwork>>(`${NOROFF_API_URL}/artworks/${id}`, {
    method: "PUT",
    headers: getArtworkRequestHeaders(),
    body: JSON.stringify(payload),
  });
}

export async function deleteArtwork(id: string): Promise<void> {
  const response = await fetch(`${NOROFF_API_URL}/artworks/${id}`, {
    method: "DELETE",
    headers: getArtworkRequestHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Failed to delete artwork: ${response.status}`);
  }
}

// Pagination, sorting, and filtering parameters for fetching artworks of a profile

export type ArtworkSortField = "created" | "updated" | "title";
export type ArtworkSortOrder = "asc" | "desc";

export type ArtworkQueryParams = {
  page?: number;
  limit?: number;
  sort?: ArtworkSortField;
  sortOrder?: ArtworkSortOrder;
};

export async function getProfileArtworks(
  name: string,
): Promise<ApiResponse<Artwork[]>> {
  return fetchJSON<ApiResponse<Artwork[]>>(
    `${NOROFF_API_URL}/profiles/${name}/artworks`,
    { headers: getArtworkRequestHeaders() },
  );
}
