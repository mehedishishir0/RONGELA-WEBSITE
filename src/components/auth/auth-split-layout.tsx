import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { BrandLogo } from "@/components/common/brand-logo";

export interface AuthSplitLayoutProps {
  asideImage: string;
  asideImageAlt: string;
  asideEyebrow: string;
  asideTitle: string;
  asideDescription: string;
  backLabel: string;
  backHref: string;
  children: ReactNode;
}

export function AuthSplitLayout({
  asideImage,
  asideImageAlt,
  asideEyebrow,
  asideTitle,
  asideDescription,
  backLabel,
  backHref,
  children,
}: AuthSplitLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#FFFDF9] text-[#292426] lg:grid-cols-2">
      {/* Left Editorial Visual Column */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-[#E2D5D8] bg-[#F2E6E9] p-12 lg:flex">
        <Image
          src={asideImage}
          alt={asideImageAlt}
          fill
          preload
          sizes="50vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292426]/45 via-transparent to-[#292426]/10"
        />

        <div className="relative z-10">
          <div className="inline-block rounded-[4px] border border-[#E2D5D8] bg-[#FFFDF9]/95 px-4 py-2 backdrop-blur-sm">
            <BrandLogo tone="burgundy" />
          </div>
        </div>

        <div className="relative z-10 max-w-[512px] rounded-[4px] border border-[#E2D5D8]/80 bg-[#292426]/90 p-8 text-[#FFFDF9] backdrop-blur-sm">
          <p className="text-[11px] font-medium uppercase leading-[14px] tracking-[1.1px] text-[#D6B77A]">
            {asideEyebrow}
          </p>
          <h2 className="mt-2 whitespace-pre-line font-serif text-[40px] font-semibold leading-[1.14] tracking-[-0.4px] text-[#FFFDF9] xl:text-[44px] xl:leading-[50px]">
            {asideTitle}
          </h2>
          <p className="mt-2 text-[14px] font-normal leading-[22px] text-[#FFFDF9]/90">
            {asideDescription}
          </p>
        </div>
      </aside>

      {/* Right Form Column */}
      <main className="flex flex-col justify-between bg-[#FFFDF9] p-6 sm:p-12 lg:p-16">
        <div className="flex items-center justify-between lg:justify-end">
          <BrandLogo tone="burgundy" className="lg:hidden" />
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium leading-4 tracking-[0.4px] text-[#514347] transition-colors hover:text-[#632D42]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[448px] py-8">{children}</div>

        <p className="text-center text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
          © 2026 Maison Aurelia · Dhaka &amp; Paris
        </p>
      </main>
    </div>
  );
}
