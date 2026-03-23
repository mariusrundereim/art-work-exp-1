import type { ApiErrorResponse } from '@/app/types/types';

export async function handleApiError(response: Response): Promise<never> {
  let payload: ApiErrorResponse | null = null;

  try {
    payload = (await response.json()) as ApiErrorResponse;
  } catch {
    throw new Error('Something went wrong. Please try again.');
  }

  const errorMessage =
    payload?.errors?.[0]?.message ||
    payload?.message ||
    `Request failed with status ${response.status}`;

  throw new Error(errorMessage);
}
