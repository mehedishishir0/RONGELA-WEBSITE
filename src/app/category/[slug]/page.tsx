import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { OrganicCurvesBackdrop } from "@/components/common/organic-curves-backdrop";
import { ProductCard } from "@/components/common/product-card";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ROUTES } from "@/constants/routes";
import {
  CATEGORY_DEPARTMENTS,
  getCategoryBySlug,
} from "@/data/categories.data";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return CATEGORY_DEPARTMENTS.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/category/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found | Maison Aurelia",
    };
  }

  return {
    title: `${category.title} | Maison Aurelia`,
    description: category.description,
  };
}

export default async function CategoryPage(
  props: PageProps<"/category/[slug]">
) {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#292426]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        {/* Department Editorial Hero Banner */}
        <section className="bg-aurelia-hero relative overflow-hidden border-b border-[#E2D5D8]">
          <OrganicCurvesBackdrop variant="hero" />

          <Container className="relative py-8 lg:py-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-2 lg:col-span-7">
                <span className="text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
                  {category.departmentLabel}
                </span>

                <h1 className="font-serif text-[36px] font-semibold leading-[1.14] tracking-[-0.4px] text-[#632D42] sm:text-[44px] sm:leading-[50px]">
                  {category.title}
                </h1>

                <p className="max-w-[677px] text-[15px] font-normal leading-[26px] text-[#38091E] sm:text-[16px]">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[475/356] w-full max-w-[475px] overflow-hidden rounded-[4px] border border-[#FFFDF9] bg-[#F2E6E9] shadow-[0_12px_36px_rgba(99,45,66,0.08)] lg:ml-auto lg:mr-0">
                  <Image
                    src={category.heroImage}
                    alt={category.heroImageAlt}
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

        {/* Category Products Section */}
        <section className="py-12 lg:py-16">
          <Container className="flex flex-col gap-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2D5D8] pb-4 md:flex-row md:items-center">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-[12px] leading-[18px] tracking-[0.1px]"
              >
                <Link
                  href={ROUTES.HOME}
                  className="text-[#514347] transition-colors hover:text-[#632D42]"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#514347]" />
                <Link
                  href={ROUTES.SHOP}
                  className="text-[#514347] transition-colors hover:text-[#632D42]"
                >
                  Shop
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#514347]" />
                <span className="font-medium text-[#632D42]">
                  {category.navLabel}
                </span>
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                {CATEGORY_DEPARTMENTS.slice(0, 6).map((dept) => {
                  const isCurrent = dept.slug === category.slug;
                  return (
                    <Link
                      key={dept.slug}
                      href={`/category/${dept.slug}`}
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.4px] transition-colors",
                        isCurrent
                          ? "border-[#632D42] bg-[#632D42] text-white"
                          : "border-[#E2D5D8] bg-white text-[#514347] hover:border-[#632D42] hover:text-[#632D42]"
                      )}
                    >
                      {dept.navLabel}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {category.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  actionLabel="ADD TO BAG"
                />
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
