import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account | Maison Aurelia",
  description:
    "Join Maison Aurelia to save your favourite pieces and enjoy faster checkout across Bangladesh.",
};

export default function RegisterPage() {
  return (
    <AuthSplitLayout
      asideImage="/images/fashion-dresses.jpg"
      asideImageAlt="Maison Aurelia satin wrap dress and leather handbag"
      asideEyebrow="THE ATELIER CIRCLE"
      asideTitle={"Your Journey to Everyday\nElegance Starts Here."}
      asideDescription="Enjoy early access to limited botanical editions, curated seasonal lookbooks, and effortless order tracking across Bangladesh."
      backLabel="Return to Boutique"
      backHref="/"
    >
      <RegisterForm />
    </AuthSplitLayout>
  );
}
