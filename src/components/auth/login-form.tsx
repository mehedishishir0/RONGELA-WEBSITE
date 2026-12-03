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

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) return;
    setStatusMessage(`Signed in as ${email.trim()}. Redirecting to your atelier profile...`);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
          WELCOME BACK
        </span>
        <h1 className="font-serif text-[36px] font-semibold leading-[42px] tracking-[-0.25px] text-[#632D42]">
          Sign In
        </h1>
        <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
          Access your saved wishlist, order tracking, and private atelier notes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="login-email"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Email Address
          </label>
          <Input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="farhana@example.com"
            className="h-12 rounded-[2px]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-[11px] font-medium leading-[14px] tracking-[0.5px] text-[#894C5A] transition-colors hover:text-[#632D42]"
            >
              Forgot Password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <div className="pt-0.5">
          <AuthCheckbox
            id="login-remember"
            checked={rememberMe}
            onChange={setRememberMe}
          >
            Remember me on this device
          </AuthCheckbox>
        </div>

        <div className="pt-1">
          <Button type="submit" className="h-[42px] w-full">
            SIGN IN
          </Button>
        </div>
      </form>

      {statusMessage ? (
        <div className="flex items-center gap-2 rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] px-4 py-3 text-[13px] font-medium text-[#632D42]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      ) : null}

      <AuthDivider />

      <GoogleAuthButton
        onClick={() =>
          setStatusMessage("Google authentication initiated for Maison Aurelia.")
        }
      />

      <p className="pt-2 text-center text-[12px] leading-[18px] tracking-[0.1px] text-[#514347]">
        New to Maison Aurelia?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#632D42] underline-offset-4 hover:underline"
        >
          Create an Account
        </Link>
      </p>
    </div>
  );
}
