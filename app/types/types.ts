export type Avatar = {
  url: string;
  alt?: string;
};

export type Banner = {
  url: string;
  alt?: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  avatar?: Avatar;
  banner?: Banner;
  venueManager?: boolean;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthUser = {
  name: string;
  email: string;
  avatar?: Avatar;
  banner?: Banner;
  venueManager?: boolean;
  accessToken?: string;
};

export type ApiResponse<T> = {
  data: T;
  meta: Record<string, unknown>;
};

export type ApiErrorResponse = {
  errors?: Array<{
    message?: string;
    code?: string;
    path?: string[];
  }>;
  status?: number;
  message?: string;
};

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  avatarUrl: string;
  avatarAlt: string;
};

export type LoginFormValues = {
  email: string;
  password: string;
};

export type StoredAuth = {
  user: AuthUser;
  accessToken: string;
  apiKey?: string;
};
