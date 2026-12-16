"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/data/journey";
import { GlassCard } from "@/components/ui/GlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !glowPathRef.current) return;

    const path = glowPathRef.current;
    const totalLength = path.getTotalLength();
    path.style.strokeDasharray = `${totalLength}`;
    path.style.strokeDashoffset = `${totalLength}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative z-10 scroll-mt-24 overflow-hidden py-28 sm:py-36"
    >
      {/* Giant Blurred Year Range Decorative Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 flex items-center justify-center select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 260"
          className="w-full max-w-6xl opacity-[0.08] blur-[5px]"
          role="presentation"
        >
          <text
            x="600"
            y="195"
            textAnchor="middle"
            fill="currentColor"
            className="font-sans font-extrabold tracking-tighter"
            fontSize="185"
          >
            20XX - 2026
          </text>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GlassCard className="reveal-blur max-w-xl p-6 sm:p-7">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
            From diploma to developer.
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            Every step grounded in engineering fundamentals, hands-on builds, and curiosity for what
            comes next.
          </p>
        </GlassCard>

        {/* Timeline Spine + Milestones */}
        <div className="relative mt-14 sm:mt-16">
          {/* Desktop Curved Animated SVG Glow Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 900"
            preserveAspectRatio="none"
            className="pointer-events-none hidden md:block absolute left-1/2 top-0 h-full w-48 -translate-x-1/2"
          >
            <defs>
              <linearGradient id="journeyGlowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f5a54a" />
                <stop offset="55%" stopColor="#4c8bf5" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            <path
              d="M120 20 C 200 160, 40 280, 120 430 C 200 580, 40 720, 120 880"
              fill="none"
              stroke="rgba(128, 140, 165, 0.22)"
              strokeWidth="2.5"
            />
            <path
              ref={glowPathRef}
              d="M120 20 C 200 160, 40 280, 120 430 C 200 580, 40 720, 120 880"
              fill="none"
              stroke="url(#journeyGlowGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="space-y-8 md:space-y-12">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={milestone.id}
                  className={`reveal-blur relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Center Dot */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute left-1/2 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[var(--bg-void)] ${
                      milestone.isNext
                        ? "bg-[#0284c7] shadow-[0_0_20px_#38e8ff]"
                        : "bg-[#f5a54a] shadow-[0_0_20px_#f5a54a]"
                    }`}
                  />

                  <div className="w-full md:w-[44%] rounded-2xl desk-glass p-6 transition-colors hover:border-[#f5a54a]/45">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                          milestone.isNext
                            ? "bg-[#2563eb]/12 text-[var(--accent-blue)] border border-[#2563eb]/35"
                            : "bg-[#f5a54a]/18 text-[var(--accent-amber-ink)] border border-[#f5a54a]/40"
                        }`}
                      >
                        {milestone.marker}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {milestone.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-lg sm:text-xl font-bold tracking-tight text-[var(--text-main)]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {milestone.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
