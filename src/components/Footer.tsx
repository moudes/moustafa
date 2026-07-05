import { links, profile } from "@/data/content";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border-low-contrast bg-surface-container-low py-section-gap">
      <div className="mx-auto flex w-full max-w-container-max flex-col items-center space-y-gutter px-margin-mobile text-center">
        <h2 className="font-heading text-headline-lg font-bold text-primary">{profile.initials}</h2>
        <p className="max-w-sm text-body-md text-text-muted">{profile.footerText}</p>
        <div className="flex flex-wrap justify-center gap-6">
          {links.map((link) => (
            <a key={link.label} className="text-body-md text-text-muted transition-colors hover:text-primary" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <p className="pt-8 font-heading text-label-sm text-text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
