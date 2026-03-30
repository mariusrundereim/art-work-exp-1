"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { LoginFormValues } from "@/app/types/types";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import { createApiKey, loginUser } from "@/lib/api/auth";
import { setStoredAuth } from "@/lib/storage/auth-storage";
import { validateLoginForm } from "@/lib/validators/auth";
import InputWithSuffix from "@/components/ui/InputWithSuffix";

function RegisteredBanner() {
  const searchParams = useSearchParams();
  if (searchParams.get("registered") !== "success") return null;
  return (
    <p
      className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
      role="status"
    >
      Registration completed. You can login now.
    </p>
  );
}

const initialValues: LoginFormValues = { email: "", password: "" };

export default function LoginForm() {
  const router = useRouter();

  const [formValues, setFormValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormValues, string>>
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

    const validationErrors = validateLoginForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const user = await loginUser({
        email: `${formValues.email.trim()}@stud.noroff.no`,
        password: formValues.password,
      });

      let apiKey = "";
      if (user.accessToken) {
        try {
          const keyResponse = await createApiKey(user.accessToken);
          apiKey = keyResponse.key;
        } catch {
          apiKey = "";
        }
      }

      if (!user.accessToken)
        throw new Error("No access token returned from login.");

      setStoredAuth({ user, accessToken: user.accessToken, apiKey });
      router.push("/profile");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to login.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Login with your registered student account to access your profile."
    >
      <div className="space-y-5">
        <Suspense>
          <RegisteredBanner />
        </Suspense>

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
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
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
          </FormField>

          {formError && (
            <p
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              role="alert"
            >
              {formError}
            </p>
          )}

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Login"}
          </Button>
        </form>

        <p className="text-sm text-slate-600">
          No account yet?{" "}
          <Link
            href="/register"
            className="font-medium text-slate-900 underline underline-offset-4"
          >
            Go to register
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
