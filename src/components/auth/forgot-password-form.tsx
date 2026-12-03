"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, KeyRound, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSentToEmail(trimmed);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E2D5D8] bg-[#F8E8EC] text-[#632D42]">
        {sentToEmail ? (
          <Mail className="h-6 w-6 stroke-[1.6]" />
        ) : (
          <KeyRound className="h-6 w-6 stroke-[1.6]" />
        )}
      </div>

      {sentToEmail ? (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
              VERIFICATION SENT
            </span>
            <h1 className="font-serif text-[36px] font-semibold leading-[42px] tracking-[-0.25px] text-[#632D42]">
              Check Your Inbox
            </h1>
            <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
              We have sent a private password reset link to{" "}
              <span className="font-medium text-[#292426]">{sentToEmail}</span>.
              Please check your inbox and spam folder.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] px-4 py-3 text-[13px] font-medium text-[#632D42]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Reset link valid for 30 minutes.</span>
          </div>

          <div className="flex flex-col gap-2 pt-1 sm:flex-row">
            <Button
              type="button"
              onClick={() => setSentToEmail(null)}
              variant="outline"
              className="h-[42px] flex-1"
            >
              TRY ANOTHER EMAIL
            </Button>
            <Button asChild className="h-[42px] flex-1">
              <Link href="/login">BACK TO SIGN IN</Link>
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
              PASSWORD RECOVERY
            </span>
            <h1 className="font-serif text-[36px] font-semibold leading-[42px] tracking-[-0.25px] text-[#632D42]">
              Forgot Your Password?
            </h1>
            <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
              Enter the email address associated with your Maison Aurelia
              account and we will send you a secure link to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="forgot-email"
                className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
              >
                Email Address
              </label>
              <Input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="farhana@example.com"
                className="h-12 rounded-[2px]"
              />
            </div>

            <Button type="submit" className="h-[42px] w-full">
              SEND RESET LINK
            </Button>
          </form>
        </>
      )}

      <div className="border-t border-[#E2D5D8] pt-3 text-center">
        <p className="text-[12px] leading-[18px] tracking-[0.1px] text-[#514347]">
          Remembered your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#632D42] underline-offset-4 hover:underline"
          >
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
