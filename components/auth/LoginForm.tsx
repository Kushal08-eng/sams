"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validations";
import { Spinner, Alert } from "react-bootstrap";

export default function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to sign in");
      }

      const result = await response.json();
      localStorage.setItem("token", result.token);
      router.push("/dashboard");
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

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          className={`form-control ${errors.email ? "is-invalid" : ""}`}
          {...register("email")}
          disabled={isLoading}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <div id="email-error" className="invalid-feedback d-block">
            {errors.email.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          className={`form-control ${errors.password ? "is-invalid" : ""}`}
          {...register("password")}
          disabled={isLoading}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
        {errors.password && (
          <div id="password-error" className="invalid-feedback d-block">
            {errors.password.message}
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
            Signing in...
          </>
        )}
        {!isLoading && "Sign In"}
      </button>

      <div className="text-center">
        <p className="text-muted small mb-0">
          Don't have an account?{" "}
          <a href="/register" className="text-decoration-none">
            Sign up
          </a>
        </p>
      </div>

      <div className="text-center mt-2">
        <a href="/forgot-password" className="text-decoration-none small">
          Forgot password?
        </a>
      </div>
    </form>
  );
}
