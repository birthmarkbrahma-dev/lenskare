"use client";

import { useReducedMotion } from "@/components/motion";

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

const LENS_BRANDS = [{ name: "Zeiss", file: "zeiss.svg", mark: true }] as const;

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

export function LensBrandRail() {
  return (
    <section aria-label="Lens brands" className="brand-rail border-b border-maroon/12 bg-ivory">
      <p className="px-5 pt-4 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
        Lens brands · ask what is in store
      </p>
      <div className="overflow-hidden pb-3 pt-1">
        <Row brands={LENS_BRANDS} direction="right" />
      </div>
    </section>
  );
}
