"use client";

import { useState } from "react";
import { experiences } from "@/data/content";
import { Icon } from "./Icon";

export function ExperienceAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="experience" className="mx-auto w-full max-w-container-max bg-surface-bright px-margin-mobile py-section-gap">
      <h2 className="mb-8 text-center font-heading text-section-title uppercase tracking-widest text-text-muted">
        Work Experience
      </h2>

      <div className="space-y-4">
        {experiences.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <article
              key={`${item.company}-${item.title}`}
              className={`overflow-hidden rounded-lg border bg-surface-container-lowest transition-all duration-300 ${
                isActive ? "border-primary" : "border-border-low-contrast"
              }`}
            >
              <button
                className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setActiveIndex(isActive ? -1 : index)}
                aria-expanded={isActive}
              >
                <span>
                  <span className="block font-heading text-headline-lg-mobile text-primary">{item.title}</span>
                  <span className="font-heading text-label-md text-text-muted">
                    {item.company} — {item.period}
                  </span>
                </span>
                <Icon
                  name="expand_more"
                  className={`transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-text-muted">
                    <p className="mb-4 text-body-md">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-surface-variant px-3 py-1 font-heading text-label-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
