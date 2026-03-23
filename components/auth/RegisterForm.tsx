'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { RegisterFormValues } from '@/app/types/types';
import AuthCard from '@/components/auth/AuthCard';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import { registerUser } from '@/lib/api/auth';
import { validateRegisterForm } from '@/lib/validators/auth';

const initialValues: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  avatarUrl: '',
  avatarAlt: '',
};

export default function RegisterForm() {
  const router = useRouter();
  const [formValues, setFormValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const validationErrors = validateRegisterForm(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await registerUser({
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        password: formValues.password,
        venueManager: false,
        avatar: formValues.avatarUrl.trim()
          ? {
              url: formValues.avatarUrl.trim(),
              alt: formValues.avatarAlt.trim(),
            }
          : undefined,
      });

      router.push('/login?registered=success');
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to register user.');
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
        <FormField
          id="name"
          label="Name"
          value={formValues.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="your_name"
          autoComplete="username"
          required
        />

        <FormField
          id="email"
          label="Student email"
          type="email"
          value={formValues.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="name@stud.noroff.no"
          autoComplete="email"
          required
        />

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            id="password"
            label="Password"
            type="password"
            value={formValues.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            required
          />

          <FormField
            id="confirmPassword"
            label="Confirm password"
            type="password"
            value={formValues.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            placeholder="Repeat your password"
            autoComplete="new-password"
            required
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            id="avatarUrl"
            label="Avatar URL"
            type="url"
            value={formValues.avatarUrl}
            onChange={handleChange}
            error={errors.avatarUrl}
            placeholder="https://example.com/avatar.jpg"
            autoComplete="url"
          />

          <FormField
            id="avatarAlt"
            label="Avatar alt text"
            value={formValues.avatarAlt}
            onChange={handleChange}
            error={errors.avatarAlt}
            placeholder="Profile photo"
          />
        </div>

        {formError ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
            {formError}
          </p>
        ) : null}

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Send'}
        </Button>
      </form>
    </AuthCard>
  );
}
