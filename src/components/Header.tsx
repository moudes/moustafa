import { profile } from "@/data/content";

const navItems = [
  { label: "Strengths", href: "#strengths" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border-low-contrast/80 bg-surface/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-container-wide items-center justify-between px-margin-mobile md:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Go to home">
          <span className="grid size-9 place-items-center rounded-xl border border-border-low-contrast bg-surface-container-lowest font-heading text-label-md font-bold text-primary shadow-sm transition-transform group-hover:-translate-y-0.5">
            {profile.initials}
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-heading text-sm font-semibold text-primary">{profile.name}</span>
            <span className="mt-1 text-xs text-text-muted">Growth · Ecommerce · Performance</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-border-low-contrast bg-surface-container-lowest p-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-4 py-2 font-heading text-sm text-text-muted transition-colors hover:bg-surface-container-low hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.cvUrl}
          className="rounded-full bg-primary px-4 py-2.5 font-heading text-sm font-medium text-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
