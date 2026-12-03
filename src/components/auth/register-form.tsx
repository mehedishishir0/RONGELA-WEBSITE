"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import {
  AuthCheckbox,
  AuthDivider,
  GoogleAuthButton,
  PasswordInput,
} from "@/components/auth/auth-form-elements";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please re-enter carefully.");
      return;
    }

    if (!acceptedTerms) {
      setErrorMessage(
        "Please agree to the Terms & Conditions and Privacy Policy to continue."
      );
      return;
    }

    setSuccessMessage(
      `Welcome to The Atelier Circle, ${fullName.trim() || "Guest"}. Your account for ${email.trim()} is ready.`
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
          PRIVATE MEMBERSHIP
        </span>
        <h1 className="font-serif text-[36px] font-semibold leading-[42px] tracking-[-0.25px] text-[#632D42]">
          Create Account
        </h1>
        <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
          Join Maison Aurelia to save your favourite pieces and enjoy faster
          checkout.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="register-name"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Full Name
          </label>
          <Input
            id="register-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Farhana Rahman"
            className="h-12 rounded-[2px]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="register-email"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Email Address
            </label>
            <Input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farhana@example.com"
              className="h-12 rounded-[2px]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="register-phone"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Phone Number
            </label>
            <Input
              id="register-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711-000000"
              className="h-12 rounded-[2px]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="register-password"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Password
          </label>
          <PasswordInput
            id="register-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="register-confirm-password"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Confirm Password
          </label>
          <PasswordInput
            id="register-confirm-password"
            required
            minLength={6}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
          />
        </div>

        <div className="pt-0.5">
          <AuthCheckbox
            id="register-terms"
            checked={acceptedTerms}
            onChange={setAcceptedTerms}
          >
            I agree to the{" "}
            <Link
              href="/#why-shop"
              className="font-medium text-[#632D42] underline-offset-2 hover:underline"
            >
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/#newsletter"
              className="font-medium text-[#632D42] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </AuthCheckbox>
        </div>

        {errorMessage ? (
          <p className="rounded-[4px] border border-[#C98291] bg-[#F8E8EC] px-3.5 py-2.5 text-[12px] font-medium text-[#632D42]">
            {errorMessage}
          </p>
        ) : null}

        <div className="pt-1">
          <Button type="submit" className="h-[42px] w-full">
            CREATE ACCOUNT
          </Button>
        </div>
      </form>

      {successMessage ? (
        <div className="flex items-center gap-2 rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] px-4 py-3 text-[13px] font-medium text-[#632D42]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      ) : null}

      <AuthDivider />

      <GoogleAuthButton
        onClick={() =>
          setSuccessMessage("Google registration initiated for Maison Aurelia.")
        }
      />

      <p className="text-center text-[12px] leading-[18px] tracking-[0.1px] text-[#514347]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#632D42] underline-offset-4 hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
