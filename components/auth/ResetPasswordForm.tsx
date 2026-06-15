"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resetPasswordFormSchema,
  type ResetPasswordFormInput,
} from "@/lib/validations";
import { Spinner, Alert } from "react-bootstrap";

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInvalidToken, setIsInvalidToken] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormInput>({
    resolver: zodResolver(resetPasswordFormSchema),
  });

  const onSubmit = async (data: ResetPasswordFormInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          password: data.password,
          confirmPassword: data.confirmPassword,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 400 && errorData.message?.includes("token")) {
          setIsInvalidToken(true);
        } else {
          throw new Error(
            errorData.message || "Failed to reset password"
          );
        }
        return;
      }

      router.push("/login?message=Password reset successful");
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isInvalidToken) {
    return (
      <div className="w-100">
        <Alert variant="danger" className="mb-3">
          This password reset link has expired or is invalid. Please request a
          new one.
        </Alert>

        <a href="/forgot-password" className="btn btn-primary w-100">
          Request New Reset Link
        </a>

        <div className="text-center mt-3">
          <a href="/login" className="text-decoration-none small">
            Back to sign in
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-100">
      {error && (
        <Alert variant="danger" className="mb-3">
          {error}
        </Alert>
      )}

      <div className="mb-3">
        <label htmlFor="password" className="form-label">
          New Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter your new password"
          className={`form-control ${
            errors.password ? "is-invalid" : ""
          }`}
          {...register("password")}
          disabled={isLoading}
          aria-describedby={
            errors.password ? "password-error" : undefined
          }
        />
        {errors.password && (
          <div id="password-error" className="invalid-feedback d-block">
            {errors.password.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="confirmPassword" className="form-label">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your new password"
          className={`form-control ${
            errors.confirmPassword ? "is-invalid" : ""
          }`}
          {...register("confirmPassword")}
          disabled={isLoading}
          aria-describedby={
            errors.confirmPassword
              ? "confirmPassword-error"
              : undefined
          }
        />
        {errors.confirmPassword && (
          <div
            id="confirmPassword-error"
            className="invalid-feedback d-block"
          >
            {errors.confirmPassword.message}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100 mb-3"
        disabled={isLoading}
      >
        {isLoading && (
          <>
            <Spinner animation="border" size="sm" className="me-2" />
            Resetting...
          </>
        )}
        {!isLoading && "Reset Password"}
      </button>

      <div className="text-center">
        <a href="/login" className="text-decoration-none small">
          Back to sign in
        </a>
      </div>
    </form>
  );
}
