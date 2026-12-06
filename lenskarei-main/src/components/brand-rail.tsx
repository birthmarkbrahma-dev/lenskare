"use client";

import { useState } from "react";
import { useReducedMotion } from "@/components/motion";
import { SITE } from "@/lib/site";

const FRAMES = [
  { name: "Prada", file: "prada.svg" },
  { name: "Police", file: "police.svg" },
  { name: "Vogue", file: "vogue.svg" },
  { name: "Luxottica", file: "luxottica.svg" },
  { name: "Flexon", file: "flexon.png" },
  { name: "Bugatti", file: "bugatti.svg" },
  { name: "Emporio Armani", file: "emporio-armani.svg" },
  { name: "Boss", file: "boss.svg" },
] as const;

const LENSES = [
  { name: "Christian Dior", file: "dior.svg" },
  { name: "Carrera", file: "carrera.svg" },
  { name: "Nike", file: "nike.svg", mark: true },
  { name: "Tom Ford", file: "tom-ford.svg" },
  { name: "Calvin Klein", file: "calvin-klein.svg" },
  { name: "Gucci", file: "gucci.svg", mark: true },
  { name: "Oakley", file: "oakley.svg" },
  { name: "Silhouette", file: "silhouette.svg" },
] as const;

type Brand = { name: string; file: string; mark?: boolean };

function Row({
  brands,
  direction,
}: {
  brands: readonly Brand[];
  direction: "left" | "right";
}) {
  const reduced = useReducedMotion();
  const filled =
    brands.length >= 4
      ? brands
      : Array.from({ length: 6 }, (_, index) => brands[index % brands.length]);
  const loop = reduced ? brands : [...filled, ...filled];

  return (
    <div
      className={
        reduced
          ? "flex flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5 py-3"
          : `brand-track flex w-max items-center ${direction === "right" ? "brand-track-right" : ""}`
      }
    >
      {loop.map((brand, index) => {
        const duplicate = !reduced && index >= filled.length;
        return (
          <span
            key={`${brand.file}-${index}`}
            aria-hidden={duplicate ? true : undefined}
            className="flex h-14 shrink-0 items-center px-7 sm:h-16 sm:px-10"
          >
            <img
              src={`/images/brands/${brand.file}`}
              alt={!duplicate && (brands.length >= 4 || index === 0) ? brand.name : ""}
              draggable={false}
              className={`w-auto object-contain ${brand.mark ? "h-9 sm:h-10" : "h-6 sm:h-7"}`}
            />
          </span>
        );
      })}
    </div>
  );
}

const LENS_BRANDS = [
  { name: "ZEISS", file: "zeiss.svg", mark: true },
  { name: "Essilor", file: "essilor.png" },
  { name: "HOYA", file: "hoya.svg" },
  { name: "Nikon Lenswear", file: "nikon.svg", mark: true },
  { name: "Rodenstock", file: "rodenstock.svg" },
  { name: "Shamir", file: "shamir.png" },
  { name: "Tokai", file: "tokai.png" },
  { name: "Kodak Lens", file: "kodak.svg", mark: true },
] as const;

const LENS_BRAND_OPTIONS = [
  "ZEISS",
  "Essilor",
  "HOYA",
  "Nikon Lenswear",
  "Rodenstock",
  "Shamir",
  "Tokai",
  "Kodak Lens",
] as const;

const COATINGS = [
  "Crizal",
  "Blue light filter",
  "Anti-reflective coating",
  "UV protection",
  "Scratch-resistant coating",
  "Photochromic coating",
] as const;

const selectClass =
  "mt-2 w-full appearance-none border border-maroon/20 bg-white bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat px-3 py-3 pr-10 text-sm text-charcoal outline-none transition-colors focus:border-maroon";

export function BrandRail() {
  return (
    <section aria-label="Frame brands" className="brand-rail border-y border-maroon/12 bg-ivory">
      <p className="px-5 pt-4 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
        Frame brands · ask what is in store
      </p>
      <div className="overflow-hidden pb-2 pt-1">
        <Row brands={FRAMES} direction="left" />
        <Row brands={LENSES} direction="right" />
      </div>
    </section>
  );
}

function LensChoices() {
  const [brand, setBrand] = useState("");
  const [coating, setCoating] = useState("");
  const noted = [brand, coating].filter(Boolean).join(", ");

  return (
    <form
      className="mx-auto grid max-w-3xl gap-4 px-5 pb-8 sm:grid-cols-2 sm:px-8"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="block">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
          Lens brand
        </span>
        <select
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
          className={selectClass}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath fill='%23600018' d='M1 1.2 6 6.2 11 1.2'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="">Choose a lens brand</option>
          {LENS_BRAND_OPTIONS.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
          Lens coating
        </span>
        <select
          value={coating}
          onChange={(event) => setCoating(event.target.value)}
          className={selectClass}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath fill='%23600018' d='M1 1.2 6 6.2 11 1.2'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="">Choose a coating</option>
          {COATINGS.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-col items-start gap-3 sm:col-span-2">
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center bg-maroon px-6 py-3.5 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-accent"
        >
          Enquire on WhatsApp
        </a>
        <p className="text-sm leading-relaxed text-muted">
          {noted
            ? `Noted for your visit: ${noted}. Confirm what is in store before you order.`
            : "Choose a lens brand and a coating, then confirm both at the store."}
        </p>
      </div>
    </form>
  );
}

export function LensBrandRail() {
  return (
    <section
      aria-label="Premium spectacle lens brands"
      className="border-b border-maroon/12 bg-ivory"
    >
      <div className="mx-auto max-w-3xl px-5 pt-8 text-center sm:px-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
          Premium spectacle lens brands
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          These lens names are a starting list. Ask which brand and coating
          the Virugambakkam store has in hand.
        </p>
      </div>
      <div className="brand-rail overflow-hidden pb-2 pt-2">
        <Row brands={LENS_BRANDS} direction="right" />
      </div>
      <LensChoices />
    </section>
  );
}
