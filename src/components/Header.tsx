import { profile } from "@/data/content";
import { Icon } from "./Icon";

export function Header() {
  return (
    <header className="fixed top-0 z-50 h-16 w-full border-b border-border-low-contrast bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-container-max items-center justify-between px-margin-mobile">
        <div className="flex items-center gap-4">
          <button className="transition-opacity hover:opacity-80" aria-label="Open menu">
            <Icon name="menu" className="text-primary" />
          </button>
          <span className="font-heading text-headline-lg-mobile font-bold text-primary">{profile.initials}</span>
        </div>
        <a
          href={profile.cvUrl}
          className="rounded bg-primary px-4 py-2 font-heading text-label-md text-on-primary transition-opacity hover:opacity-80"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
