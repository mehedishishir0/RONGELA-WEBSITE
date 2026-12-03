import type { Metadata } from "next";
import Image from "next/image";
import {
  Gift,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "About Us | Maison Aurelia",
  description:
    "Founded in Dhaka with an international atelier sensibility, Maison Aurelia curates authentic skincare, cosmetics, fine jewellery, timepieces, and fluid wardrobe staples.",
};

const ATELIER_VALUES = [
  {
    id: "authenticity",
    icon: ShieldCheck,
    title: "Proven Authenticity",
    description:
      "Direct partnerships with authorized ateliers and verified distributors.",
  },
  {
    id: "formulation",
    icon: Sparkles,
    title: "Mindful Formulation",
    description:
      "Dermatologically tested skincare and cruelty-free colour cosmetics.",
  },
  {
    id: "presentation",
    icon: Gift,
    title: "Keepsake Presentation",
    description:
      "Every parcel arrives in our signature warm-ivory and burgundy box.",
  },
  {
    id: "concierge",
    icon: HeartHandshake,
    title: "Personal Concierge",
    description:
      "Shade matching and sizing guidance from our Dhaka styling team.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#292426]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 py-12 lg:py-16">
        <Container className="flex flex-col gap-12">
          {/* Editorial Story Intro */}
          <div className="flex max-w-[768px] flex-col gap-2">
            <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
              OUR STORY
            </span>
            <h1 className="font-serif text-[40px] font-semibold leading-[1.1] tracking-[-0.5px] text-[#632D42] sm:text-[56px] sm:leading-[62px]">
              Curated for Quiet Confidence
            </h1>
            <p className="pt-1 text-[15px] font-normal leading-[26px] text-[#514347] sm:text-[16px]">
              Founded in Dhaka with an international atelier sensibility, Maison
              Aurelia brings together authentic skincare, refined cosmetics,
              fine jewellery, timepieces, and fluid wardrobe staples under one
              calm, trustworthy roof.
            </p>
          </div>

          {/* Atelier Showcase Frame */}
          <div className="rounded-[4px] border border-[#E2D5D8] bg-[#F2E6E9] p-4 sm:p-8">
            <div className="relative aspect-[1182/568] w-full overflow-hidden rounded-[2px]">
              <Image
                src="/images/hero-beauty.jpg"
                alt="Maison Aurelia warm ivory atelier interior and curated collection"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 1184px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#E2D5D8] pb-14 md:grid-cols-2">
            <article className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-8">
              <h2 className="font-serif text-[28px] font-semibold leading-[34px] tracking-[-0.15px] text-[#632D42]">
                Our Mission
              </h2>
              <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
                To make authentic, thoughtfully formulated beauty and timeless
                fashion accessible to women across Bangladesh without the
                clutter, guesswork, or compromise of conventional marketplaces.
              </p>
            </article>

            <article className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-8">
              <h2 className="font-serif text-[28px] font-semibold leading-[34px] tracking-[-0.15px] text-[#632D42]">
                Our Vision
              </h2>
              <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
                To become South Asia&apos;s most trusted women&apos;s lifestyle
                house—celebrated for editorial restraint, enduring quality, and
                personal care that honours everyday rituals.
              </p>
            </article>
          </div>

          {/* Four Atelier Values */}
          <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {ATELIER_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.id} className="flex flex-col items-start gap-2">
                  <Icon className="h-6 w-6 stroke-[1.5] text-[#632D42]" />
                  <h3 className="text-[16px] font-medium leading-6 text-[#292426]">
                    {value.title}
                  </h3>
                  <p className="text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
