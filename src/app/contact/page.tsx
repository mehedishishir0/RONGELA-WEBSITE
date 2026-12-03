import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { OrganicCurvesBackdrop } from "@/components/common/organic-curves-backdrop";
import { SectionHeading } from "@/components/common/section-heading";
import { InstagramIcon } from "@/components/common/social-icons";
import { ContactForm } from "@/components/contact/contact-form";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Contact Us | Maison Aurelia",
  description:
    "Reach the Maison Aurelia concierge desk in Dhaka for order care, shade advice, sizing guidance, and private appointments.",
};

const CONTACT_INFO_CARDS = [
  {
    id: "support",
    icon: Headphones,
    title: "Customer Support",
    description:
      "We're here to assist with your shopping experience, shade matching, and order care.",
    detail: "Sat – Thu · 10:00 AM – 8:00 PM BST",
    detailClassName: "text-[#894C5A]",
  },
  {
    id: "email",
    icon: Mail,
    title: "Email Us",
    description:
      "For questions, orders, and general inquiries—our concierge replies within 4 business hours.",
    detail: "concierge@maisonaurelia.com",
    href: "mailto:concierge@maisonaurelia.com",
    detailClassName: "text-[#632D42]",
  },
  {
    id: "phone",
    icon: Phone,
    title: "Call Us",
    description:
      "Speak directly with our customer support team for immediate assistance.",
    detail: "+880 1711-004829",
    href: "tel:+8801711004829",
    detailClassName: "font-mono text-[#632D42]",
  },
];

const FAQ_ITEMS = [
  {
    question: "How fast is delivery in Bangladesh?",
    answer:
      "Express Dhaka delivery arrives within 24–48 hours. Nationwide courier across Chattogram, Sylhet, and other districts takes 3–4 business days.",
  },
  {
    question: "Can I get shade or sizing advice?",
    answer:
      "Yes—message our beauty specialists above or call us during atelier hours for personalized lipstick shade and dress sizing guidance.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Unworn apparel and sealed cosmetics may be returned or exchanged within 14 days of delivery with complimentary pickup in Dhaka.",
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#292426]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        {/* Contact Hero Section */}
        <section className="bg-aurelia-hero relative overflow-hidden border-b border-[#E2D5D8]">
          <OrganicCurvesBackdrop variant="hero" />

          <Container className="relative py-12 lg:py-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col items-start gap-4 lg:col-span-7">
                <span className="inline-block border-b border-[#D6B77A] pb-1 text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
                  GET IN TOUCH
                </span>

                <h1 className="font-serif text-[36px] font-semibold leading-[1.14] tracking-[-0.4px] text-[#632D42] sm:text-[44px] sm:leading-[50px]">
                  We&apos;d Love to Hear From You
                </h1>

                <p className="max-w-[656px] text-[15px] font-normal leading-[26px] text-[#38091E] sm:text-[16px]">
                  Whether you have a question about an order, need help choosing
                  the perfect product, or simply want to connect with us,
                  we&apos;re always happy to help.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[475/356] w-full max-w-[475px] overflow-hidden rounded-[4px] border border-[#FFFDF9] bg-[#F2E6E9] shadow-[0_12px_36px_rgba(99,45,66,0.08)] lg:ml-auto lg:mr-0">
                  <Image
                    src="/images/campaign-beauty-redefined.jpg"
                    alt="Maison Aurelia concierge and beauty atelier"
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 475px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Three Contact Information Blocks */}
        <section className="pt-12">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {CONTACT_INFO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-8"
                  >
                    <div className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#F8E8EC] text-[#632D42]">
                      <Icon className="h-5 w-5 stroke-[1.6]" />
                    </div>
                    <h2 className="text-[18px] font-semibold leading-[26px] tracking-[-0.1px] text-[#632D42]">
                      {card.title}
                    </h2>
                    <p className="text-[14px] font-normal leading-[22px] text-[#514347]">
                      {card.description}
                    </p>
                    {card.href ? (
                      <a
                        href={card.href}
                        className={`pt-1 text-[12px] font-medium leading-4 tracking-[0.4px] hover:underline ${card.detailClassName}`}
                      >
                        {card.detail}
                      </a>
                    ) : (
                      <p
                        className={`pt-1 text-[12px] font-medium leading-4 tracking-[0.4px] ${card.detailClassName}`}
                      >
                        {card.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Contact Form + Location, Hours & Social */}
        <section className="py-10 lg:py-12">
          <Container>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                {/* Flagship Location */}
                <div className="flex flex-col gap-4 rounded-[4px] border border-[#E2D5D8] bg-white p-8">
                  <div>
                    <span className="text-[11px] font-medium uppercase leading-[14px] tracking-[1.1px] text-[#894C5A]">
                      VISIT OUR FLAGSHIP
                    </span>
                    <h2 className="mt-1 font-serif text-[22px] font-semibold leading-7 text-[#632D42]">
                      Dhaka Atelier &amp; Boutique
                    </h2>
                  </div>

                  <div className="flex items-start gap-2 text-[14px] leading-[22px] text-[#514347]">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.5] text-[#632D42]" />
                    <span>
                      House 24, Road 71, Gulshan 2, Dhaka 1212, Bangladesh
                    </span>
                  </div>

                  <div className="flex h-[220px] flex-col items-center justify-center gap-1 rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] p-4 text-center">
                    <MapPin className="h-7 w-7 stroke-[1.5] text-[#632D42]" />
                    <p className="text-[14px] font-medium leading-5 text-[#632D42]">
                      Gulshan 2 Atelier Location
                    </p>
                    <p className="text-[12px] leading-[18px] text-[#514347]">
                      23.7937° N, 90.4066° E · Private appointments welcome
                    </p>
                  </div>
                </div>

                {/* Support Availability */}
                <div className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-8">
                  <h3 className="text-[16px] font-medium leading-6 text-[#632D42]">
                    Customer Support Availability
                  </h3>
                  <div className="flex items-center justify-between border-b border-[#E2D5D8] py-2 text-[12px] leading-[18px]">
                    <span className="text-[#514347]">Saturday – Thursday</span>
                    <span className="text-[#292426]">10:00 AM – 8:00 PM BST</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#E2D5D8] py-2 text-[12px] leading-[18px]">
                    <span className="text-[#514347]">Friday</span>
                    <span className="text-[#292426]">3:00 PM – 8:00 PM BST</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[12px] leading-[18px]">
                    <span className="text-[#514347]">Average Response Time</span>
                    <span className="font-medium text-[#632D42]">
                      Under 4 business hours
                    </span>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-8">
                  <h3 className="text-[16px] font-medium leading-6 text-[#632D42]">
                    Connect With Us
                  </h3>
                  <p className="text-[12px] leading-[18px] text-[#514347]">
                    Follow @maisonaurelia.atelier for seasonal lookbooks and
                    beauty rituals.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <Link
                      href={ROUTES.NEWSLETTER}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E2D5D8] px-3 py-1.5 text-[11px] font-medium tracking-[0.5px] text-[#292426] transition-colors hover:border-[#632D42] hover:text-[#632D42]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>Instagram</span>
                    </Link>
                    <Link
                      href={ROUTES.NEWSLETTER}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E2D5D8] px-3 py-1.5 text-[11px] font-medium tracking-[0.5px] text-[#292426] transition-colors hover:border-[#632D42] hover:text-[#632D42]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Facebook</span>
                    </Link>
                    <Link
                      href={ROUTES.NEWSLETTER}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E2D5D8] px-3 py-1.5 text-[11px] font-medium tracking-[0.5px] text-[#292426] transition-colors hover:border-[#632D42] hover:text-[#632D42]"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>Pinterest</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ Preview Section */}
        <section
          id="faq"
          className="bg-aurelia-hero relative overflow-hidden border-t border-[#E2D5D8] py-16"
        >
          <OrganicCurvesBackdrop variant="hero" />

          <Container className="relative flex flex-col gap-8">
            <SectionHeading
              eyebrow="QUICK ANSWERS"
              title="Frequently Asked Questions"
              rightSlot={
                <Link
                  href={ROUTES.ABOUT}
                  className="inline-flex items-center gap-1 text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#632D42] transition-colors hover:text-[#894C5A]"
                >
                  <span>VIEW ALL FAQS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {FAQ_ITEMS.map((faq) => (
                <article
                  key={faq.question}
                  className="flex flex-col gap-2 rounded-[4px] border border-[#E2D5D8] bg-white p-6"
                >
                  <h3 className="text-[16px] font-medium leading-6 text-[#632D42]">
                    {faq.question}
                  </h3>
                  <p className="text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
