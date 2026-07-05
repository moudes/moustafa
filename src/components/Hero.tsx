import { profile } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden px-margin-mobile">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-10">
        {/* Replace this remote image with /public/profile.jpg when you have your final image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="h-full w-full object-cover grayscale" src={profile.heroImage} alt="" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-container-max">
        <p className="mb-4 font-heading text-section-title uppercase tracking-widest text-text-muted">
          {profile.eyebrow}
        </p>
        <h1 className="mb-6 max-w-[760px] font-heading text-[42px] font-semibold leading-[1.05] tracking-[-0.04em] text-primary md:text-headline-xl">
          {profile.headline}
        </h1>
        <p className="max-w-[640px] text-body-lg text-text-muted">
          <strong className="font-medium text-primary">{profile.name}</strong> — {profile.summary}
        </p>
      </div>
    </section>
  );
}
