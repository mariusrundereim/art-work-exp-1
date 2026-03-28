import type {
  ApiResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/app/types/types";
import { NOROFF_API_HEADERS, NOROFF_API_URL } from "@/lib/api/config";
import { handleApiError } from "@/lib/api/handle-api-error";

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthUser> {
  const response = await fetch(`${NOROFF_API_URL}/auth/register`, {
    method: "POST",
    headers: NOROFF_API_HEADERS,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = (await response.json()) as ApiResponse<AuthUser>;
  return result.data;
}

export async function loginUser(payload: LoginPayload): Promise<AuthUser> {
  const response = await fetch(`${NOROFF_API_URL}/auth/login?_holidaze=true`, {
    method: "POST",
    headers: NOROFF_API_HEADERS,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = (await response.json()) as ApiResponse<AuthUser>;
  return result.data;
}

export async function createApiKey(
  accessToken: string,
  name = "Frontend App Key",
) {
  const response = await fetch(`${NOROFF_API_URL}/auth/create-api-key`, {
    method: "POST",
    headers: {
      ...NOROFF_API_HEADERS,
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = (await response.json()) as ApiResponse<{
    key: string;
    name: string;
    status: string;
  }>;
  return result.data;
}
