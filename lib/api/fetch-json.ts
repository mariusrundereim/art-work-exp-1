import { handleApiError } from '@/lib/api/handle-api-error';

export async function fetchJSON<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const contentType = response.headers.get('content-type') ?? '';

  if (!contentType.includes('application/json')) {
    throw new Error('Expected JSON response from server.');
  }

  return (await response.json()) as T;
}
