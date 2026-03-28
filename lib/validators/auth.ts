import type { LoginFormValues, RegisterFormValues } from "@/app/types/types";

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

const usernamePattern = /^[\w.-]+$/;
const namePattern = /^[A-Za-z0-9_]+$/;

export function validateRegisterForm(values: RegisterFormValues) {
  const errors: ValidationErrors<keyof RegisterFormValues> = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  } else if (!namePattern.test(values.name.trim())) {
    errors.name = "Name can only contain letters, numbers, and underscore.";
  }

  if (!values.email.trim()) {
    errors.email = "Student username is required.";
  } else if (values.email.includes("@")) {
    errors.email = "Enter only your username, not the full email address.";
  } else if (!usernamePattern.test(values.email.trim())) {
    errors.email =
      "Username can only contain letters, numbers, dots, and hyphens.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (values.avatarUrl.trim()) {
    try {
      new URL(values.avatarUrl.trim());
    } catch {
      errors.avatarUrl = "Avatar must be a valid URL.";
    }
  }

  if (values.avatarAlt.trim() && !values.avatarUrl.trim()) {
    errors.avatarAlt = "Add an avatar URL before alt text.";
  }

  return errors;
}

export function validateLoginForm(values: LoginFormValues) {
  const errors: ValidationErrors<keyof LoginFormValues> = {};

  if (!values.email.trim()) {
    errors.email = "Student username is required.";
  } else if (values.email.includes("@")) {
    errors.email = "Enter only your username, not the full email address.";
  } else if (!usernamePattern.test(values.email.trim())) {
    errors.email =
      "Username can only contain letters, numbers, dots, and hyphens.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}
