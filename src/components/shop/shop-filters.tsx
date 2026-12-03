"use client";

import { Check } from "lucide-react";

import {
  SHOP_BRANDS,
  SHOP_FILTER_CATEGORIES,
  SHOP_TONE_SWATCHES,
} from "@/data/shop.data";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/format";
import type {
  ShopBrand,
  ShopDepartment,
  ShopTone,
} from "@/types/product.types";

export interface ShopFilterState {
  categories: ShopDepartment[];
  maxPrice: number;
  brands: ShopBrand[];
  tones: ShopTone[];
  minRating45: boolean;
  inStockOnly: boolean;
}

export const DEFAULT_SHOP_FILTERS: ShopFilterState = {
  categories: [],
  maxPrice: 10000,
  brands: [],
  tones: [],
  minRating45: false,
  inStockOnly: false,
};

interface FilterCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

function FilterCheckbox({ checked, onChange, label }: FilterCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-[12px] leading-[18px] tracking-[0.1px] text-[#514347] select-none hover:text-[#292426]">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          "flex h-[16px] w-[16px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border transition-colors",
          checked
            ? "border-[#632D42] bg-[#632D42] text-white"
            : "border-[#E2D5D8] bg-white hover:border-[#894C5A]"
        )}
      >
        {checked ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
      </button>
      <span onClick={onChange}>{label}</span>
    </label>
  );
}

export interface ShopFiltersProps {
  filters: ShopFilterState;
  onToggleCategory: (category: ShopDepartment) => void;
  onMaxPriceChange: (price: number) => void;
  onToggleBrand: (brand: ShopBrand) => void;
  onToggleTone: (tone: ShopTone) => void;
  onToggleRating: () => void;
  onToggleInStock: () => void;
  onReset: () => void;
  className?: string;
}

export function ShopFilters({
  filters,
  onToggleCategory,
  onMaxPriceChange,
  onToggleBrand,
  onToggleTone,
  onToggleRating,
  onToggleInStock,
  onReset,
  className,
}: ShopFiltersProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-[4px] border border-[#E2D5D8] bg-white p-6",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[#E2D5D8] pb-2">
        <h2 className="text-[16px] font-medium leading-6 text-[#632D42]">
          Filters
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-[11px] font-medium uppercase leading-[14px] tracking-[0.55px] text-[#894C5A] transition-colors hover:text-[#632D42]"
        >
          RESET
        </button>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#292426]">
          CATEGORY
        </h3>
        <div className="flex flex-col gap-2">
          {SHOP_FILTER_CATEGORIES.map((category) => (
            <FilterCheckbox
              key={category.id}
              checked={filters.categories.includes(category.id)}
              onChange={() => onToggleCategory(category.id)}
              label={`${category.label} (${category.displayCount})`}
            />
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-col gap-2 border-t border-[#E2D5D8] pt-4">
        <h3 className="text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#292426]">
          PRICE (BDT)
        </h3>
        <input
          type="range"
          min={500}
          max={10000}
          step={100}
          value={filters.maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum price in BDT"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E2D5D8] accent-[#632D42]"
        />
        <div className="flex items-center justify-between text-[12px] leading-[18px] tracking-[0.1px]">
          <span className="text-[#514347]">{formatBdt(500)}</span>
          <span className="font-medium text-[#632D42]">
            Up to {formatBdt(filters.maxPrice)}
          </span>
        </div>
      </div>

      {/* Brand */}
      <div className="flex flex-col gap-2 border-t border-[#E2D5D8] pt-4">
        <h3 className="text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#292426]">
          BRAND
        </h3>
        <div className="flex flex-col gap-2">
          {SHOP_BRANDS.map((brand) => (
            <FilterCheckbox
              key={brand}
              checked={filters.brands.includes(brand)}
              onChange={() => onToggleBrand(brand)}
              label={brand}
            />
          ))}
        </div>
      </div>

      {/* Shade & Tone */}
      <div className="flex flex-col gap-2.5 border-t border-[#E2D5D8] pt-4">
        <h3 className="text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#292426]">
          SHADE & TONE
        </h3>
        <div className="flex flex-wrap items-center gap-2.5">
          {SHOP_TONE_SWATCHES.map((swatch) => {
            const active = filters.tones.includes(swatch.id);
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => onToggleTone(swatch.id)}
                aria-label={swatch.label}
                aria-pressed={active}
                title={swatch.label}
                className={cn(
                  "h-6 w-6 cursor-pointer rounded-full border border-[#E2D5D8] transition-all",
                  active &&
                    "ring-2 ring-[#632D42] ring-offset-2 ring-offset-white"
                )}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Rating & Stock */}
      <div className="flex flex-col gap-2 border-t border-[#E2D5D8] pt-4">
        <h3 className="text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#292426]">
          RATING & STOCK
        </h3>
        <FilterCheckbox
          checked={filters.minRating45}
          onChange={onToggleRating}
          label="4.5 Stars & Above"
        />
        <FilterCheckbox
          checked={filters.inStockOnly}
          onChange={onToggleInStock}
          label="In Stock Only"
        />
      </div>
    </div>
  );
}
