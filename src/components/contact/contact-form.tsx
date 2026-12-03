"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSubmittedRef(email.trim());
    setFullName("");
    setEmail("");
    setPhone("");
    setOrderNumber("");
    setSubject("");
    setMessage("");
  }

  return (
    <div className="rounded-[4px] border border-[#E2D5D8] bg-white p-6 sm:p-10">
      <div className="border-b border-[#E2D5D8] pb-3">
        <span className="text-[11px] font-medium uppercase leading-[14px] tracking-[1.1px] text-[#894C5A]">
          CONCIERGE DESK
        </span>
        <h2 className="mt-1 font-serif text-[28px] font-semibold leading-[34px] tracking-[-0.15px] text-[#632D42]">
          Send Us a Message
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-name"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Full Name
            </label>
            <Input
              id="contact-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Farhana Rahman"
              className="h-12 rounded-[2px] bg-[#FFFDF9]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-email"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Email Address
            </label>
            <Input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farhana@example.com"
              className="h-12 rounded-[2px] bg-[#FFFDF9]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-phone"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Phone Number
            </label>
            <Input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711-000000"
              className="h-12 rounded-[2px] bg-[#FFFDF9]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-order"
              className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
            >
              Order Number (optional)
            </label>
            <Input
              id="contact-order"
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. #MA-2026-8419"
              className="h-12 rounded-[2px] bg-[#FFFDF9]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-subject"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Subject
          </label>
          <Input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Order inquiry, shade advice, or sizing"
            className="h-12 rounded-[2px] bg-[#FFFDF9]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-message"
            className="text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How may our concierge assist you today?"
            className="w-full rounded-[2px] border border-[#E2D5D8] bg-[#FFFDF9] px-4 py-3 text-[14px] leading-[22px] text-[#292426] placeholder:text-[#6B7280] focus-visible:border-[#632D42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632D42]/30"
          />
        </div>

        <div className="pt-1">
          <Button type="submit" className="h-[42px] px-8">
            SUBMIT MESSAGE
          </Button>
        </div>

        {submittedRef ? (
          <div className="flex items-center gap-2 rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] px-4 py-3 text-[13px] font-medium text-[#632D42]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Thank you — our concierge team will reply to {submittedRef} within
              4 business hours.
            </span>
          </div>
        ) : null}
      </form>
    </div>
  );
}
