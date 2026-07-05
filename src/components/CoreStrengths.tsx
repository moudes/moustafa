import { strengths } from "@/data/content";
import { Icon } from "./Icon";

export function CoreStrengths() {
  return (
    <section id="strengths" className="mx-auto w-full max-w-container-max px-margin-mobile py-section-gap">
      <h2 className="mb-8 text-center font-heading text-section-title uppercase tracking-widest text-text-muted">
        Core Strengths
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {strengths.map((item) => (
          <article
            key={item.title}
            className={`rounded-xl border border-border-low-contrast bg-surface-container-lowest p-8 transition-colors duration-300 hover:border-primary ${
              item.wide ? "md:col-span-2" : ""
            }`}
          >
            <Icon name={item.icon} className="mb-4 text-4xl text-primary" filled />
            <h3 className="mb-2 font-heading text-headline-lg-mobile text-primary">{item.title}</h3>
            <p className="text-body-md text-text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
