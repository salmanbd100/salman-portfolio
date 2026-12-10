"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { experiences } from "@/lib/data";

const withStrongClass = (html: string) =>
  html.replace(/<strong>/g, '<strong class="text-ink font-medium">');

function BulletList({ bullets }: { bullets: string[] }) {
  return (
    <ul className="list-none flex flex-col gap-2.5 mb-4">
      {bullets.map((bullet, i) => (
        <li
          key={i}
          className="text-[0.875rem] text-ink2 flex gap-2.5 items-start leading-[1.65]"
        >
          <span className="text-accent shrink-0 mt-px text-[0.75rem]">→</span>
          <span dangerouslySetInnerHTML={{ __html: withStrongClass(bullet) }} />
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={cn(
        "max-w-[1060px] mx-auto px-7 py-14 border-t border-bg3",
        "transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      {/* Section header */}
      <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-accent mb-2 flex items-center gap-1.5">
        Experience
        <span className="w-8 h-px bg-accent/40" />
      </div>
      <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-ink mb-2 leading-[1.1]">
        Where I&apos;ve shipped.
      </h2>
      <p className="text-[0.95rem] text-ink3 leading-[1.75] max-w-[560px] mb-9">
        Norwegian public sector, Swiss enterprise, US startups — delivered
        across time zones in remote-first teams.
      </p>

      {/* Experience list */}
      <div className="flex flex-col">
        {experiences.map((exp, index) => (
          <div
            key={exp.company}
            className={cn(
              "grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 py-8 border-b border-bg3",
              "transition-all duration-500",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4",
              index === 0 && "pt-0"
            )}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            {/* Left meta */}
            <div>
              <div className="font-medium text-[0.88rem] text-ink mb-1">
                {exp.company}
              </div>
              <div className="font-mono text-[0.65rem] text-ink3 tracking-[0.04em] mb-1">
                {exp.period}
              </div>
              <div className="text-[0.72rem] text-ink3">{exp.location}</div>
              <span className="inline-block bg-blue-bg text-blue text-[0.62rem] font-medium px-2 py-0.5 rounded-full mt-1.5 tracking-[0.04em]">
                {exp.clientFlag} {exp.clientLabel}
              </span>
            </div>

            {/* Right content */}
            <div>
              <h3 className="font-serif text-[1.5rem] font-semibold tracking-[-0.01em] mb-2">
                {exp.role}
              </h3>
              {(exp.rolePeriod || exp.previousRoles) && (
                <ul className="list-none flex flex-col gap-0.5 mb-3 -mt-1">
                  {exp.rolePeriod && (
                    <li className="font-mono text-[0.65rem] text-ink3 tracking-[0.04em]">
                      {exp.rolePeriod}
                    </li>
                  )}
                  {exp.previousRoles?.map((r) => (
                    <li
                      key={r.title}
                      className="font-mono text-[0.65rem] text-ink3 tracking-[0.04em]"
                    >
                      Previously {r.title} &middot; {r.period}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-[0.9rem] text-ink2 mb-4 leading-[1.75]">
                {exp.summary}
              </p>

              {exp.bullets.length > 0 && <BulletList bullets={exp.bullets} />}

              {exp.sections?.map((section) => (
                <div key={section.heading}>
                  <div className="text-[0.68rem] font-semibold tracking-[0.1em] uppercase text-ink3 mb-2.5 mt-5 flex items-center gap-2">
                    {section.heading}
                    <span className="flex-1 h-px bg-bg3" />
                  </div>
                  <BulletList bullets={section.bullets} />
                </div>
              ))}

              {/* Tags */}
              {exp.tags.length > 0 && (
                <div className="flex flex-wrap gap-[5px]">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[0.68rem] bg-bg2 text-ink2 border border-bg3 px-2.5 py-1 rounded-[4px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
