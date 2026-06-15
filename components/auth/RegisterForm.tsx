"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { Spinner, Alert } from "react-bootstrap";

export default function RegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<
    "weak" | "fair" | "good" | "strong" | null
  >(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "STUDENT",
    },
  });

  const password = watch("password");

  const calculatePasswordStrength = (pwd: string) => {
    if (!pwd) {
      setPasswordStrength(null);
      return;
    }

    let strength = 0;
    if (pwd.length >= 12) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[!@#$%^&*]/.test(pwd)) strength++;

    if (strength <= 2) setPasswordStrength("weak");
    else if (strength === 3) setPasswordStrength("fair");
    else if (strength === 4) setPasswordStrength("good");
    else setPasswordStrength("strong");
  };

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
          role: data.role,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create account");
      }

      router.push(
        "/login?message=Account created! Sign in below"
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case "weak":
        return "danger";
      case "fair":
        return "warning";
      case "good":
        return "info";
      case "strong":
        return "success";
      default:
        return "light";
    }
  };

  const getStrengthLabel = () => {
    switch (passwordStrength) {
      case "weak":
        return "Weak";
      case "fair":
        return "Fair";
      case "good":
        return "Good";
      case "strong":
        return "Strong";
      default:
        return "";
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-100">
      {error && (
        <Alert variant="danger" className="mb-3">
          {error}
        </Alert>
      )}

      <div className="row mb-3">
        <div className="col-6">
          <label htmlFor="firstName" className="form-label">
            First Name
          </label>
          <input
            id="firstName"
            type="text"
            placeholder="John"
            className={`form-control ${
              errors.firstName ? "is-invalid" : ""
            }`}
            {...register("firstName")}
            disabled={isLoading}
            aria-describedby={
              errors.firstName ? "firstName-error" : undefined
            }
          />
          {errors.firstName && (
            <div id="firstName-error" className="invalid-feedback d-block">
              {errors.firstName.message}
            </div>
          )}
        </div>

        <div className="col-6">
          <label htmlFor="lastName" className="form-label">
            Last Name
          </label>
          <input
            id="lastName"
            type="text"
            placeholder="Doe"
            className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
            {...register("lastName")}
            disabled={isLoading}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
          />
          {errors.lastName && (
            <div id="lastName-error" className="invalid-feedback d-block">
              {errors.lastName.message}
            </div>
          )}
        </div>
      </div>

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

      <div className="mb-3">
        <label htmlFor="role" className="form-label">
          Role
        </label>
        <select
          id="role"
          className={`form-control ${errors.role ? "is-invalid" : ""}`}
          {...register("role")}
          disabled={isLoading}
          aria-describedby={errors.role ? "role-error" : undefined}
        >
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
          <option value="ADMIN">Administrator</option>
        </select>
        {errors.role && (
          <div id="role-error" className="invalid-feedback d-block">
            {errors.role.message}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="password" className="form-label d-flex justify-content-between align-items-center">
          <span>Password</span>
          {passwordStrength && (
            <small className={`text-${getStrengthColor()}`}>
              {getStrengthLabel()}
            </small>
          )}
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter a strong password"
          className={`form-control ${errors.password ? "is-invalid" : ""}`}
          {...register("password", {
            onChange: (e) => calculatePasswordStrength(e.target.value),
          })}
          disabled={isLoading}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
        {passwordStrength && (
          <div
            className={`mt-2`}
            style={{
              height: "4px",
              backgroundColor: `var(--bs-${getStrengthColor()})`,
              borderRadius: "2px",
              opacity: 0.7,
            }}
          />
        )}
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
          placeholder="Confirm your password"
          className={`form-control ${
            errors.confirmPassword ? "is-invalid" : ""
          }`}
          {...register("confirmPassword")}
          disabled={isLoading}
          aria-describedby={
            errors.confirmPassword ? "confirmPassword-error" : undefined
          }
        />
        {errors.confirmPassword && (
          <div id="confirmPassword-error" className="invalid-feedback d-block">
            {errors.confirmPassword.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <div className="form-check">
          <input
            id="terms"
            type="checkbox"
            className="form-check-input"
            required
            disabled={isLoading}
            aria-describedby="terms-help"
          />
          <label htmlFor="terms" className="form-check-label">
            I agree to the{" "}
            <a href="#" className="text-decoration-none">
              Terms and Conditions
            </a>
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100 mb-3"
        disabled={isLoading}
      >
        {isLoading && (
          <>
            <Spinner animation="border" size="sm" className="me-2" />
            Creating Account...
          </>
        )}
        {!isLoading && "Create Account"}
      </button>

      <div className="text-center">
        <p className="text-muted small mb-0">
          Already have an account?{" "}
          <a href="/login" className="text-decoration-none">
            Sign in
          </a>
        </p>
      </div>
    </form>
  );
}
