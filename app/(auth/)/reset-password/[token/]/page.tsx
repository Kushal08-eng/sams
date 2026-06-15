import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import { Suspense } from "react";

export const metadata = {
  title: "Create New Password - SAMS",
  description: "Reset your SAMS account password",
};

interface ResetPasswordPageProps {
  params: {
    token: string;
  };
}

export default function ResetPasswordPage({ params }: ResetPasswordPageProps) {
  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Create New Password</h1>
        <p className="text-muted">Enter your new password below</p>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <ResetPasswordForm token={params.token} />
      </Suspense>
    </>
  );
}
