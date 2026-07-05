import { brands } from "@/data/content";

function BrandRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-content" aria-hidden={hidden}>
      {brands.map((brand) => (
        <span key={brand} className="font-heading text-headline-lg font-bold opacity-30 grayscale">
          {brand}
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section className="border-y border-border-low-contrast bg-surface-container-lowest py-12" aria-label="Worked with brands">
      <div className="marquee-container">
        <BrandRow />
        <BrandRow hidden />
      </div>
    </section>
  );
}
