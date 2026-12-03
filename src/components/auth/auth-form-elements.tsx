"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Check, Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

export type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        type={visible ? "text" : "password"}
        className={cn("h-12 rounded-[2px] pr-11", className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#514347] transition-colors hover:text-[#632D42]"
      >
        {visible ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

export interface AuthCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}

export function AuthCheckbox({
  id,
  checked,
  onChange,
  children,
}: AuthCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-2 text-[12px] leading-[18px] tracking-[0.1px] text-[#514347] select-none"
    >
      <button
        id={id}
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "mt-0.5 flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border transition-colors",
          checked
            ? "border-[#632D42] bg-[#632D42] text-white"
            : "border-[#E2D5D8] bg-white hover:border-[#894C5A]"
        )}
      >
        {checked ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
      </button>
      <span>{children}</span>
    </label>
  );
}

export function AuthDivider() {
  return (
    <div className="flex items-center gap-4 py-1">
      <div className="h-px flex-1 bg-[#E2D5D8]" />
      <span className="text-[11px] font-medium uppercase leading-[14px] tracking-[0.55px] text-[#514347]">
        OR CONTINUE WITH
      </span>
      <div className="h-px flex-1 bg-[#E2D5D8]" />
    </div>
  );
}

export interface GoogleAuthButtonProps {
  onClick?: () => void;
}

export function GoogleAuthButton({ onClick }: GoogleAuthButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#E2D5D8] bg-white px-6 text-[12px] font-medium leading-4 tracking-[0.4px] text-[#292426] transition-colors hover:border-[#894C5A] hover:bg-[#F9EEF1]/60"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.21 7.21 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.02 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.01C.37 7.45 0 8.89 0 11.67s.37 4.22 1.01 5.5l4.01-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.79 1.01 6.83l4.01 3.14C6 6.94 8.75 4.75 12 4.75Z"
        />
      </svg>
      <span>Continue with Google</span>
    </button>
  );
}
