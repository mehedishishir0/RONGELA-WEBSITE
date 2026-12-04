import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In | SHIMI",
  description:
    "Sign in to your SHIMI private client account for saved wishlists, order tracking, and atelier notes.",
};

export default function LoginPage() {
  return (
    <AuthSplitLayout
      asideImage="/images/campaign-beauty-redefined.jpg"
      asideImageAlt="SHIMI luxury beauty essentials on blush satin"
      asideEyebrow="PRIVATE CLIENT ATELIER"
      asideTitle={"A Little Luxury,\nEvery Day."}
      asideDescription="Discover beauty, elegance, and everything that makes you feel special."
      backLabel="Return to Boutique"
      backHref="/"
    >
      <LoginForm />
    </AuthSplitLayout>
  );
}
