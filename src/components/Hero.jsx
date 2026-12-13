import { profile } from "../data/profile";
import { sections } from "../data/sections";
import { stats } from "../data/stats";
import Button from "./Button";
import FrogMark from "./FrogMark";

const fireflies = [
  { id: 1, top: "8%", left: "8%", delay: "0s" },
  { id: 2, top: "5%", left: "38%", delay: "1.2s" },
  { id: 3, top: "20%", left: "50%", delay: "2.4s" },
  { id: 4, top: "12%", left: "88%", delay: "0.6s" },
  { id: 5, top: "56%", left: "93%", delay: "1.8s" },
  { id: 6, top: "82%", left: "44%", delay: "3s" },
  { id: 7, top: "72%", left: "6%", delay: "2s" },
];

function Hero() {
  const {
    firstName,
    middleName,
    lastName,
    role,
    tagline,
    location,
    school,
    portrait,
    portraitAlt,
  } = profile;
  const { primaryCta, secondaryCta, projectsCard } = sections.hero;
  const projectCount = stats.find((stat) => stat.id === "projects").value;

  return (
    <section id="top" className="grain overflow-hidden">
      {}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-48 size-[40rem] rounded-full bg-accent/15 blur-[140px] dark:bg-accent/5"
      />

      {}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
      >
        {fireflies.map((fly) => (
          <span
            key={fly.id}
            className="absolute size-1.5 animate-drift rounded-full bg-accent shadow-[0_0_14px_4px_var(--color-accent)]"
            style={{ top: fly.top, left: fly.left, animationDelay: fly.delay }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] md:gap-12 md:pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30.5rem)]">
        {}
        <div className="flex flex-col gap-7 md:gap-8">
          <p className="flex w-fit items-center gap-2.5 rounded-full border border-divider bg-surface/80 px-3.5 py-2 font-mono text-xs tracking-widest text-text-muted uppercase md:text-sm">
            <span className="size-2 rounded-full bg-primary" />
            Based in {location}
          </p>

          <h1 className="font-display text-display-sm font-semibold md:text-display-m lg:text-display">
            <span className="block">{firstName}</span>
            <em className="block text-primary">{middleName}</em>
            <span className="block">
              {lastName}
              <span className="text-accent">.</span>
            </span>
          </h1>

          <div className="space-y-3 md:space-y-4">
            <p className="font-mono text-xs tracking-widest text-label uppercase md:text-sm">
              {role}
            </p>
            <p className="max-w-xl text-lg md:text-xl">{tagline}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        {}
        <div className="relative mx-auto aspect-[488/640] w-full max-w-[22rem] self-end md:max-w-none">
          <div aria-hidden="true">
            <div className="absolute top-[64%] left-1/2 aspect-square w-[90%] -translate-1/2 rounded-full bg-primary/35 blur-3xl" />
            {[
              { size: "w-[135%]", ring: "border-primary/10" },
              { size: "w-[119%]", ring: "border-primary/15" },
              { size: "w-[102%]", ring: "border-primary/25" },
            ].map((ripple) => (
              <div
                key={ripple.size}
                className={`absolute top-[64%] left-1/2 aspect-square -translate-1/2 rounded-full border ${ripple.size} ${ripple.ring}`}
              />
            ))}
            {}
            <svg
              viewBox="0 0 100 100"
              className="absolute top-[64%] left-1/2 w-[86%] -translate-1/2 fill-soft"
            >
              <path d="M50 50 L79.25 22.72 A40 40 0 1 1 66.27 13.46 Z" />
            </svg>
          </div>

          <img
            src={portrait}
            alt={portraitAlt}
            width="1080"
            height="1044"
            className="absolute bottom-0 left-1/2 w-[106%] max-w-none -translate-x-1/2 mask-b-from-80%"
          />

          {}
          <div className="absolute bottom-[12%] -left-2 flex items-center gap-3 rounded-2xl border border-divider bg-surface/85 px-4 py-3 shadow-card-hover backdrop-blur md:left-0">
            <span className="font-display text-4xl font-semibold text-primary">
              {projectCount}
            </span>
            <span className="text-sm leading-tight">
              {projectsCard.title}
              <br />
              <span className="text-text-muted">{projectsCard.subtitle}</span>
            </span>
          </div>
          <div className="absolute top-[30%] -right-2 flex items-center gap-3 rounded-2xl border border-divider bg-surface/85 px-4 py-3 shadow-card-hover backdrop-blur md:right-0">
            <FrogMark className="size-7" />
            <span className="text-sm leading-tight">
              <span className="font-mono text-xs text-label">
                {school.short} · {school.program}
              </span>
              <br />
              {school.year} student
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
