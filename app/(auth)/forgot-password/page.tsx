import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { Suspense } from "react";

export const metadata = {
  title: "Reset Password - SAMS",
  description: "Reset your SAMS account password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Reset Password</h1>
        <p className="text-muted">Enter your email to receive a reset link</p>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <ForgotPasswordForm />
      </Suspense>
    </>
  );
}
