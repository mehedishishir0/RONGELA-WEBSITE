"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronDown, ChevronRight, Search, SlidersHorizontal } from "lucide-react";

import { ProductCard } from "@/components/common/product-card";
import { Container } from "@/components/layout/container";
import {
  DEFAULT_SHOP_FILTERS,
  ShopFilters,
  type ShopFilterState,
} from "@/components/shop/shop-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import {
  SHOP_PRODUCTS,
  SHOP_SORT_OPTIONS,
  type ShopSortValue,
} from "@/data/shop.data";
import { cn } from "@/lib/cn";
import type {
  ShopBrand,
  ShopDepartment,
  ShopTone,
} from "@/types/product.types";

const ITEMS_PER_PAGE = 8;

const VALID_DEPARTMENTS = new Set<ShopDepartment>([
  "cosmetics",
  "skincare",
  "jewellery",
  "watches",
  "fashion",
  "handbags",
]);

function toggleArrayItem<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";

  return (
    <ShopCatalogContent
      key={initialCategory}
      initialCategory={initialCategory}
    />
  );
}

function ShopCatalogContent({ initialCategory }: { initialCategory: string }) {

  const [filters, setFilters] = useState<ShopFilterState>(() => {
    if (
      initialCategory &&
      VALID_DEPARTMENTS.has(initialCategory as ShopDepartment)
    ) {
      return {
        ...DEFAULT_SHOP_FILTERS,
        categories: [initialCategory as ShopDepartment],
      };
    }
    return DEFAULT_SHOP_FILTERS;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<ShopSortValue>("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = SHOP_PRODUCTS.filter((product) => {
      if (
        query &&
        !product.title.toLowerCase().includes(query) &&
        !product.category.toLowerCase().includes(query)
      ) {
        return false;
      }

      if (
        filters.categories.length > 0 &&
        (!product.department ||
          !filters.categories.includes(product.department))
      ) {
        return false;
      }

      if (product.price > filters.maxPrice) {
        return false;
      }

      if (
        filters.brands.length > 0 &&
        (!product.brand || !filters.brands.includes(product.brand))
      ) {
        return false;
      }

      if (
        filters.tones.length > 0 &&
        (!product.tone || !filters.tones.includes(product.tone))
      ) {
        return false;
      }

      if (filters.minRating45 && (product.rating?.score ?? 0) < 4.5) {
        return false;
      }

      if (filters.inStockOnly && product.inStock === false) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        sorted.sort(
          (a, b) => (b.rating?.score ?? 0) - (a.rating?.score ?? 0)
        );
        break;
      case "newest":
        sorted.sort(
          (a, b) =>
            Number(b.badge?.label === "NEW") - Number(a.badge?.label === "NEW")
        );
        break;
      case "featured":
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
        );
        break;
    }

    return sorted;
  }, [filters, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  function handleReset() {
    setFilters(DEFAULT_SHOP_FILTERS);
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
  }

  function updateFilters(updater: (prev: ShopFilterState) => ShopFilterState) {
    setFilters(updater);
    setCurrentPage(1);
  }

  const filterHandlers = {
    onToggleCategory: (category: ShopDepartment) =>
      updateFilters((prev) => ({
        ...prev,
        categories: toggleArrayItem(prev.categories, category),
      })),
    onMaxPriceChange: (maxPrice: number) =>
      updateFilters((prev) => ({ ...prev, maxPrice })),
    onToggleBrand: (brand: ShopBrand) =>
      updateFilters((prev) => ({
        ...prev,
        brands: toggleArrayItem(prev.brands, brand),
      })),
    onToggleTone: (tone: ShopTone) =>
      updateFilters((prev) => ({
        ...prev,
        tones: toggleArrayItem(prev.tones, tone),
      })),
    onToggleRating: () =>
      updateFilters((prev) => ({ ...prev, minRating45: !prev.minRating45 })),
    onToggleInStock: () =>
      updateFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly })),
    onReset: handleReset,
  };

  return (
    <Container className="py-8">
      {/* Breadcrumb */}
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
        <span className="font-medium text-[#632D42]">Shop All</span>
      </nav>

      {/* Page Header */}
      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[#E2D5D8] pb-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-[32px] font-semibold leading-[38px] tracking-[-0.25px] text-[#632D42] sm:text-[36px] sm:leading-[42px]">
            All Curated Pieces
          </h1>
          <p className="max-w-[561px] text-[14px] font-normal leading-[22px] text-[#514347]">
            Explore our complete collection across cosmetics, skincare, fine
            jewellery, watches, silk dresses, and leather carryalls.
          </p>
        </div>

        <p className="shrink-0 text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
          Showing {paginatedProducts.length} of{" "}
          {filteredAndSortedProducts.length} products
        </p>
      </div>

      {/* Search + Sort + Mobile Filter Trigger */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-[448px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#514347]" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Filter products by name..."
            aria-label="Filter products by name"
            className="h-10 rounded-[2px] pl-10 text-[14px]"
          />
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsMobileFilterOpen(true)}
            className="h-10 rounded-[2px] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </Button>

          <div className="relative ml-auto">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as ShopSortValue);
                setCurrentPage(1);
              }}
              aria-label="Sort products"
              className="h-10 cursor-pointer appearance-none rounded-[2px] border border-[#E2D5D8] bg-white pl-4 pr-10 text-[14px] text-[#292426] focus-visible:border-[#632D42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632D42]/30"
            >
              {SHOP_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          </div>
        </div>
      </div>

      {/* Sidebar + Product Grid */}
      <div className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-[272px_1fr]">
        <aside aria-label="Product filters" className="hidden lg:block">
          <ShopFilters filters={filters} {...filterHandlers} />
        </aside>

        <div className="flex flex-col gap-8">
          {paginatedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-[4px] border border-[#E2D5D8] bg-white px-6 py-16 text-center">
              <p className="font-serif text-2xl font-semibold text-[#632D42]">
                No pieces match your current filters
              </p>
              <p className="max-w-md text-[14px] text-[#514347]">
                Try clearing one or more filters or broadening your price range to
                discover more curated pieces.
              </p>
              <Button type="button" onClick={handleReset} className="mt-2">
                RESET ALL FILTERS
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlistPlacement="footer"
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-center gap-2 border-t border-[#E2D5D8] pt-6"
            >
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isActive = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border text-[12px] font-medium tracking-[0.4px] transition-colors",
                      isActive
                        ? "border-[#632D42] bg-[#632D42] text-white"
                        : "border-[#E2D5D8] bg-white text-[#292426] hover:border-[#632D42] hover:text-[#632D42]"
                    )}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                className={cn(
                  "flex h-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#E2D5D8] bg-white px-4 text-[12px] font-medium tracking-[0.4px] text-[#292426] transition-colors",
                  safePage >= totalPages
                    ? "cursor-not-allowed opacity-45"
                    : "hover:border-[#632D42] hover:text-[#632D42]"
                )}
              >
                Next
              </button>
            </nav>
          ) : null}
        </div>
      </div>

      {/* Mobile Filters Sheet */}
      <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
        <SheetContent side="left" className="overflow-y-auto">
          <SheetTitle className="mb-4">Filter Collection</SheetTitle>
          <ShopFilters
            filters={filters}
            {...filterHandlers}
            className="border-0 p-0"
          />
        </SheetContent>
      </Sheet>
    </Container>
  );
}
