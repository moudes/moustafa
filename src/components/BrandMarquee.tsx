import { brands, type BrandItem } from "@/data/content";

function BrandLogo({ brand }: { brand: BrandItem }) {
  const content = brand.logoSrc ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={brand.logoSrc} alt={brand.name} className="max-h-8 w-auto max-w-[140px] object-contain grayscale opacity-70 transition-all group-hover:opacity-100" />
  ) : (
    <span className="font-heading text-headline-lg font-bold opacity-30 grayscale transition-opacity group-hover:opacity-60">
      {brand.shortName ?? brand.name}
    </span>
  );

  if (brand.href) {
    return (
      <a href={brand.href} className="group inline-flex min-w-[140px] items-center justify-center" aria-label={brand.name}>
        {content}
      </a>
    );
  }

  return <span className="group inline-flex min-w-[140px] items-center justify-center">{content}</span>;
}

function BrandRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-content" aria-hidden={hidden}>
      {brands.map((brand) => (
        <BrandLogo key={brand.name} brand={brand} />
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section className="border-y border-border-low-contrast bg-surface-container-lowest py-10 md:py-12" aria-label="Worked with brands">
      <div className="mx-auto mb-6 flex w-full max-w-container-wide items-center justify-between px-margin-mobile md:px-8">
        <p className="font-heading text-section-title uppercase tracking-widest text-text-muted">Worked with / trusted by</p>
        <p className="hidden text-sm text-text-muted md:block">Text fallback now, logo-ready later</p>
      </div>
      <div className="marquee-container">
        <BrandRow />
        <BrandRow hidden />
      </div>
    </section>
  );
}
