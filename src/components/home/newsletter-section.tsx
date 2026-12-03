"use client";

import { useState, type FormEvent } from "react";

import { OrganicCurvesBackdrop } from "@/components/common/organic-curves-backdrop";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail("");
  }

  return (
    <section
      id="newsletter"
      className="bg-aurelia-editorial relative overflow-hidden border-t border-[#E2D5D8] py-16"
    >
      <OrganicCurvesBackdrop variant="newsletter" />

      <Container className="relative flex flex-col items-center text-center">
        <div className="flex max-w-[672px] flex-col items-center gap-4 px-2">
          <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
            PRIVATE ATELIER LIST
          </span>

          <h2 className="font-serif text-[32px] font-semibold leading-[38px] tracking-[-0.25px] text-[#632D42] sm:text-[36px] sm:leading-[42px]">
            Join the Aurelia Journal
          </h2>

          <p className="max-w-[448px] text-[14px] font-normal leading-[22px] text-[#38091E]">
            Receive early access to seasonal capsule drops, beauty ritual guides,
            and 10% off your first order.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-1 flex w-full max-w-[448px] flex-col gap-2 sm:flex-row"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-[44px] flex-1 rounded-[2px]"
            />
            <Button type="submit" className="h-[44px] px-8">
              SUBSCRIBE
            </Button>
          </form>

          {submittedEmail ? (
            <p className="text-[13px] font-medium text-[#632D42]">
              Welcome to the Atelier List — we&apos;ve sent your 10% welcome
              privilege to {submittedEmail}.
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
