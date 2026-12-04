import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password | SHIMI",
  description:
    "Request a secure password recovery link for your SHIMI client account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthSplitLayout
      asideImage="/images/skincare.jpg"
      asideImageAlt="SHIMI botanical skincare glass bottles"
      asideEyebrow="ACCOUNT CONCIERGE"
      asideTitle={"Effortless, Secure\nAccount Recovery."}
      asideDescription="We will send a private verification link straight to your inbox so you can return to your wishlist and orders in moments."
      backLabel="Back to Sign In"
      backHref="/login"
    >
      <ForgotPasswordForm />
    </AuthSplitLayout>
  );
}
