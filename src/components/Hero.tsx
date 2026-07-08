import { heroStats, positioningTags, profile } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-margin-mobile pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle_at_top_left,#ffffff_0,#f9f9f9_42%,#eeeeee_100%)]" />
      <div className="mx-auto grid w-full max-w-container-wide gap-8 md:grid-cols-[1.08fr_0.92fr] md:items-center">
        <div className="order-2 md:order-1">
          <p className="mb-4 font-heading text-section-title uppercase tracking-widest text-text-muted">{profile.eyebrow}</p>
          <h1 className="max-w-3xl font-heading text-[38px] font-semibold leading-[1.04] tracking-[-0.045em] text-primary sm:text-[48px] md:text-[64px]">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-8 text-text-muted md:text-body-lg">
            <strong className="font-semibold text-primary">{profile.name}</strong> — {profile.summary}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={profile.primaryCta.href} className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 font-heading text-sm font-medium text-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90">
              {profile.primaryCta.label}
            </a>
            <a href={profile.secondaryCta.href} className="inline-flex items-center justify-center rounded-full border border-border-low-contrast bg-surface-container-lowest px-5 py-3 font-heading text-sm font-medium text-primary shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary">
              {profile.secondaryCta.label}
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {positioningTags.map((tag) => (
              <span key={tag} className="rounded-full border border-border-low-contrast bg-surface-container-lowest px-3 py-1.5 font-heading text-xs font-medium text-text-muted">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="order-1 md:order-2">
          <div className="relative mx-auto max-w-[430px] rounded-[2rem] border border-border-low-contrast bg-surface-container-lowest p-3 shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
            <div className="overflow-hidden rounded-[1.5rem] bg-surface-container-low">
              {/* Replace this remote image with /public/profile.jpg when you have your final image. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="aspect-[4/4.35] w-full object-cover grayscale" src={profile.heroImage} alt="" />
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/85 p-4 shadow-lg backdrop-blur-xl">
              <p className="font-heading text-sm font-semibold text-primary">{profile.role}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-surface-container-lowest p-3 text-center">
                    <p className="font-heading text-sm font-semibold text-primary">{stat.value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wide text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
