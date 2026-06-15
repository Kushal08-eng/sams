import RegisterForm from "@/components/auth/RegisterForm";
import { Suspense } from "react";

export const metadata = {
  title: "Create Account - SAMS",
  description: "Create a new SAMS account",
};

export default function RegisterPage() {
  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Create Account</h1>
        <p className="text-muted">Join SAMS today</p>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <RegisterForm />
      </Suspense>
    </>
  );
}
