"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { RegisterFormValues } from "@/app/types/types";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import { registerUser } from "@/lib/api/auth";
import { validateRegisterForm } from "@/lib/validators/auth";
import InputWithSuffix from "@/components/ui/InputWithSuffix";

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  avatarUrl: "",
  avatarAlt: "",
};

export default function RegisterForm() {
  const router = useRouter();
  const [formValues, setFormValues] =
    useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterFormValues, string>>
  >({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const validationErrors = validateRegisterForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await registerUser({
        name: formValues.name.trim(),
        email: `${formValues.email.trim()}@stud.noroff.no`,
        password: formValues.password,
        venueManager: false,
        avatar: formValues.avatarUrl.trim()
          ? {
              url: formValues.avatarUrl.trim(),
              alt: formValues.avatarAlt.trim(),
            }
          : undefined,
      });
      router.push("/login?registered=success");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to register user.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create account"
      description="Register with your Noroff student email to continue. After success, you will be redirected to login."
    >
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <FormField label="Name" htmlFor="name" error={errors.name}>
          <Input
            id="name"
            name="name"
            value={formValues.name}
            onChange={handleChange}
            placeholder="your_name"
            autoComplete="username"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </FormField>

        <FormField label="Student email" htmlFor="email" error={errors.email}>
          <InputWithSuffix
            id="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            placeholder="your.name"
            autoComplete="username"
            suffix="@stud.noroff.no"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </FormField>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="Password"
            htmlFor="password"
            error={errors.password}
          >
            <Input
              id="password"
              name="password"
              type="password"
              value={formValues.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
          </FormField>

          <FormField
            label="Confirm password"
            htmlFor="confirmPassword"
            error={errors.confirmPassword}
          >
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formValues.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
              autoComplete="new-password"
              required
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirmPassword-error" : undefined
              }
            />
          </FormField>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="Avatar URL"
            htmlFor="avatarUrl"
            error={errors.avatarUrl}
          >
            <Input
              id="avatarUrl"
              name="avatarUrl"
              type="url"
              value={formValues.avatarUrl}
              onChange={handleChange}
              placeholder="https://example.com/avatar.jpg"
              autoComplete="url"
              aria-invalid={Boolean(errors.avatarUrl)}
              aria-describedby={
                errors.avatarUrl ? "avatarUrl-error" : undefined
              }
            />
          </FormField>

          <FormField
            label="Avatar alt text"
            htmlFor="avatarAlt"
            error={errors.avatarAlt}
          >
            <Input
              id="avatarAlt"
              name="avatarAlt"
              value={formValues.avatarAlt}
              onChange={handleChange}
              placeholder="Profile photo"
              aria-invalid={Boolean(errors.avatarAlt)}
              aria-describedby={
                errors.avatarAlt ? "avatarAlt-error" : undefined
              }
            />
          </FormField>
        </div>

        {formError && (
          <p
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            role="alert"
          >
            {formError}
          </p>
        )}

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
