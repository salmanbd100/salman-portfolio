"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { breadthItems } from "@/lib/data";

export function About() {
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
      { threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={cn(
        "max-w-[1060px] mx-auto px-7 py-14 border-t border-bg3",
        "transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
      )}
    >
      {/* Section label */}
      <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-accent mb-2 flex items-center gap-1.5">
        About me
        <span className="w-8 h-px bg-accent/40" />
      </div>

      {/* About grid */}
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 items-start">
        {/* Left — profile photo */}
        <div className="relative">
          <div className="relative w-full aspect-[3/4] rounded-[10px] overflow-hidden bg-bg2 border border-bg3">
            <Image
              src="/profile.jpg"
              alt="Salman Rahman — Senior Software Engineer"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 300px"
              priority
            />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-ink text-bg text-[0.7rem] font-medium px-3.5 py-2 rounded-md tracking-[0.04em] whitespace-nowrap">
            📍 Dhaka · Remote-first since 2017
          </div>
        </div>

        {/* Right — body */}
        <div>
          <h3 className="font-serif text-[1.75rem] font-semibold tracking-[-0.01em] leading-[1.25] mb-4">
            I sit between the client and the code.
          </h3>

          <p className="text-[0.93rem] text-ink2 leading-[1.8] mb-4">
            I work directly with{" "}
            <strong className="text-ink font-medium">
              product owners and stakeholders
            </strong>{" "}
            to understand the problem, then design the system, ship it, and
            support it in production. I&apos;ve worked that{" "}
            <strong className="text-ink font-medium">forward-deployed</strong>{" "}
            way for <strong className="text-ink font-medium">9+ years</strong>{" "}
            with teams in{" "}
            <strong className="text-ink font-medium">
              Norway, Switzerland and the US
            </strong>
            .
          </p>

          <p className="text-[0.93rem] text-ink2 leading-[1.8] mb-4">
            My current focus is{" "}
            <strong className="text-ink font-medium">
              agentic AI development
            </strong>
            : tool-using agents, LLM workflows, and bringing AI into real
            products and engineering workflows. I build full-stack with{" "}
            <strong className="text-ink font-medium">
              TypeScript, React/Next.js, Svelte, Node.js, Express and GraphQL
            </strong>
            , use{" "}
            <strong className="text-ink font-medium">
              PostgreSQL and Prisma
            </strong>{" "}
            for data, and deploy with{" "}
            <strong className="text-ink font-medium">
              Docker, AWS and CI/CD
            </strong>
            .
          </p>

          <p className="text-[0.93rem] text-ink2 leading-[1.8] mb-4">
            A{" "}
            <strong className="text-ink font-medium">
              statistics background (MSc, University of Dhaka)
            </strong>{" "}
            shapes how I build with AI: measure before shipping, evaluate model
            outputs against real data, and don&apos;t trust an agent until it
            works on real inputs.
          </p>

          <p className="text-[0.93rem] text-ink2 leading-[1.8] mb-5">
            Start with{" "}
            <strong className="text-ink font-medium">
              the problem you need solved
            </strong>{" "}
            — location, notice, and paperwork are details we can sort out after.
            I&apos;m in Dhaka, and I&apos;ve been shipping with teams in Oslo,
            Zurich, and the US for nine years.
          </p>

          {/* Breadth grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
            {breadthItems.map((item) => (
              <div
                key={item.label}
                className="bg-bg2 border border-bg3 rounded-md px-4 py-3.5 border-l-[3px] border-l-accent"
              >
                <div className="text-[0.68rem] font-medium tracking-[0.08em] uppercase text-accent mb-1">
                  {item.label}
                </div>
                <div className="text-[0.78rem] text-ink2 leading-[1.5]">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
