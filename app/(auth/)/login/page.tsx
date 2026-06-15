import LoginForm from "@/components/auth/LoginForm";
import { Suspense } from "react";

export const metadata = {
  title: "Sign In - SAMS",
  description: "Sign in to your SAMS account",
};

export default function LoginPage() {
  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Sign In</h1>
        <p className="text-muted">Welcome back to SAMS</p>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </>
  );
}
