"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";

import { BrandLogo } from "@/components/common/brand-logo";
import { BagDrawer } from "@/components/layout/bag-drawer";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SHOP_DROPDOWN_ITEMS } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { ALL_CATALOG_PRODUCTS } from "@/data/homepage.data";
import { useStoreState } from "@/hooks/use-store-state";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/format";

function isNavItemActive(label: string, pathname: string): boolean {
  switch (label) {
    case "Home":
      return pathname === "/";
    case "Shop":
      return pathname.startsWith("/shop");
    case "Cosmetics":
      return (
        pathname === "/category/cosmetics" ||
        pathname === "/category/skincare" ||
        pathname === "/category/lip-cheek-tints" ||
        pathname === "/category/hair-care" ||
        pathname === "/category/beauty-tools"
      );
    case "Jewellery":
      return (
        pathname === "/category/jewellery" ||
        pathname === "/category/bridal-keepsakes"
      );
    case "Watches":
      return pathname === "/category/watches";
    case "Fashion":
      return (
        pathname === "/category/fashion" || pathname === "/category/handbags"
      );
    case "About":
      return pathname === "/about";
    case "Contact":
      return pathname === "/contact";
    default:
      return false;
  }
}

export function Navbar() {
  const pathname = usePathname();
  const {
    bagCount,
    wishlistCount,
    wishlistIds,
    toggleWishlist,
    addToBag,
    setIsBagOpen,
  } = useStoreState();

  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = ALL_CATALOG_PRODUCTS.filter((product) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const wishlistedProducts = ALL_CATALOG_PRODUCTS.filter((product) =>
    wishlistIds.includes(product.id)
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2D5D8] bg-[#FFFDF9]/95 backdrop-blur-sm">
        <Container className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#292426] transition-colors hover:bg-[#F9EEF1] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <BrandLogo tone="burgundy" />
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isItemActive = isNavItemActive(item.label, pathname);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setIsShopOpen(true)}
                    onMouseLeave={() => setIsShopOpen(false)}
                  >
                    <div className="flex items-center gap-1 pb-1">
                      <Link
                        href={item.href}
                        className={cn(
                          "relative text-[13px] font-semibold leading-[18px] tracking-[0.6px] transition-colors",
                          isItemActive
                            ? "text-[#632D42] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-[#632D42]"
                            : "text-[#292426] hover:text-[#632D42]"
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsShopOpen((prev) => !prev)}
                        aria-label="Toggle shop menu"
                        aria-expanded={isShopOpen}
                        className={cn(
                          "cursor-pointer transition-colors",
                          isItemActive ? "text-[#632D42]" : "text-[#292426] hover:text-[#632D42]"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-150",
                            isShopOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    {isShopOpen ? (
                      <div className="absolute left-0 top-full pt-2">
                        <div className="w-56 rounded-[4px] border border-[#E2D5D8] bg-[#FFFDF9] py-2 shadow-lg">
                          {SHOP_DROPDOWN_ITEMS.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setIsShopOpen(false)}
                              className="block px-4 py-2 text-[13px] font-medium text-[#292426] transition-colors hover:bg-[#F9EEF1] hover:text-[#632D42]"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative pb-1 text-[13px] font-semibold leading-[18px] tracking-[0.6px] transition-colors",
                    isItemActive
                      ? "text-[#632D42] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#632D42]"
                      : "text-[#292426] hover:text-[#632D42]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search catalog"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#292426] transition-colors hover:bg-[#F9EEF1] hover:text-[#632D42]"
            >
              <Search className="h-[20px] w-[20px] stroke-[1.6]" />
            </button>

            <Link
              href={ROUTES.LOGIN}
              aria-label="Customer account"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#292426] transition-colors hover:bg-[#F9EEF1] hover:text-[#632D42]"
            >
              <User className="h-[20px] w-[20px] stroke-[1.6]" />
            </Link>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#292426] transition-colors hover:bg-[#F9EEF1] hover:text-[#632D42]"
            >
              <Heart className="h-[20px] w-[20px] stroke-[1.6]" />
              {wishlistCount > 0 ? (
                <Badge
                  variant="count"
                  className="absolute right-1 top-1 flex items-center justify-center"
                >
                  {wishlistCount}
                </Badge>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#292426] transition-colors hover:bg-[#F9EEF1] hover:text-[#632D42]"
            >
              <ShoppingBag className="h-[20px] w-[20px] stroke-[1.6]" />
              {bagCount > 0 ? (
                <Badge
                  variant="count"
                  className="absolute right-1 top-1 flex items-center justify-center"
                >
                  {bagCount}
                </Badge>
              ) : null}
            </button>
          </div>
        </Container>
      </header>

      <BagDrawer />

      {/* Mobile Navigation Drawer */}
      <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
        <SheetContent side="left" className="gap-6">
          <SheetTitle className="flex items-center">
            <BrandLogo
              tone="burgundy"
              className="h-9 sm:h-10"
              onClick={() => setIsMobileNavOpen(false)}
            />
          </SheetTitle>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileNavOpen(false)}
                className={cn(
                  "border-b border-[#E2D5D8]/60 py-2 text-[15px] font-medium",
                  isNavItemActive(item.label, pathname)
                    ? "text-[#632D42]"
                    : "text-[#292426]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>

      {/* Catalog Search Drawer */}
      <Sheet open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <SheetContent side="right" className="flex flex-col gap-4">
          <SheetTitle>Search Atelier</SheetTitle>
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search beauty, watches, jewellery..."
            aria-label="Search products"
          />
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {filteredProducts.length === 0 ? (
              <p className="py-8 text-center text-[13px] text-[#514347]">
                No pieces matched &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-[4px] border border-[#E2D5D8] bg-white p-2.5"
                >
                  <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-[2px] bg-[#F9EEF1]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium uppercase tracking-[0.5px] text-[#837377]">
                      {product.category}
                    </p>
                    <p className="truncate text-[13px] font-medium text-[#292426]">
                      {product.title}
                    </p>
                    <p className="text-[12px] font-medium text-[#632D42]">
                      {formatBdt(product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToBag(product);
                      setIsSearchOpen(false);
                    }}
                    className="cursor-pointer rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] px-2.5 py-1.5 text-[11px] font-medium text-[#632D42] transition-colors hover:bg-[#632D42] hover:text-white"
                  >
                    Add
                  </button>
                </div>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Wishlist Drawer */}
      <Sheet open={isWishlistOpen} onOpenChange={setIsWishlistOpen}>
        <SheetContent side="right" className="flex flex-col gap-4">
          <SheetTitle>Saved Wishlist ({wishlistCount})</SheetTitle>
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {wishlistedProducts.length === 0 ? (
              <p className="py-8 text-center text-[13px] text-[#514347]">
                Tap the heart icon on any piece to save it here.
              </p>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-[4px] border border-[#E2D5D8] bg-white p-2.5"
                >
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-[2px] bg-[#F9EEF1]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium uppercase tracking-[0.5px] text-[#837377]">
                      {product.category}
                    </p>
                    <p className="truncate text-[13px] font-medium text-[#292426]">
                      {product.title}
                    </p>
                    <p className="text-[12px] font-medium text-[#632D42]">
                      {formatBdt(product.price)}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        addToBag(product);
                        setIsWishlistOpen(false);
                      }}
                      className="cursor-pointer rounded-[4px] bg-[#632D42] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#4F2334]"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="cursor-pointer text-[11px] text-[#837377] hover:text-[#632D42]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
