"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "@/lib/validations";
import { Spinner, Alert } from "react-bootstrap";

export default function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || "Failed to send reset email"
        );
      }

      setSuccess(true);
      reset();
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-100">
      {error && (
        <Alert variant="danger" className="mb-3">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" className="mb-3">
          Check your email for a password reset link. The link will expire in 1
          hour.
        </Alert>
      )}

      {!success && (
        <>
          <div className="mb-4">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={`form-control ${
                errors.email ? "is-invalid" : ""
              }`}
              {...register("email")}
              disabled={isLoading}
              aria-describedby={
                errors.email ? "email-error" : undefined
              }
            />
            {errors.email && (
              <div id="email-error" className="invalid-feedback d-block">
                {errors.email.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading && (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Sending...
              </>
            )}
            {!isLoading && "Send Reset Link"}
          </button>
        </>
      )}

      {success && (
        <button
          type="button"
          className="btn btn-secondary w-100"
          onClick={() => {
            setSuccess(false);
            reset();
          }}
        >
          Send Another Link
        </button>
      )}

      <div className="text-center mt-3">
        <a href="/login" className="text-decoration-none small">
          Back to sign in
        </a>
      </div>
    </form>
  );
}
