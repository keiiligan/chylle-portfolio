import { profile } from "../data/profile";
import { sections } from "../data/sections";
import { skillGroups } from "../data/skills";
import { stats } from "../data/stats";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

const tileStyles = {
  surface: "border border-divider bg-surface",
  soft: "bg-soft",
  primary: "bg-primary text-on-primary",
};

function BentoTile({
  variant = "surface",
  padding = "p-6 md:p-8",
  className = "",
  children,
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl ${padding} ${tileStyles[variant]} ${className}`}
    >
      {children}
    </div>
  );
}

function TileLabel({ children, className = "text-label" }) {
  return (
    <p
      className={`font-mono text-xs tracking-widest uppercase md:text-sm ${className}`}
    >
      {children}
    </p>
  );
}

function About() {
  const { label, title, intro, tiles } = sections.about;
  const { bio, nickname, school, location, locationDetail, currently } =
    profile;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-32 md:pb-16"
    >
      <SectionHeading
        id="about-title"
        label={label}
        title={title}
        intro={intro}
      />

      <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
        {}
        <BentoTile className="flex flex-col justify-between gap-6 md:col-span-2 md:min-h-75">
          <div className="space-y-4">
            <TileLabel>{tiles.bio}</TileLabel>
            <p className="text-lg md:text-xl md:leading-8">{bio}</p>
          </div>
          <p className="font-display text-2xl font-semibold text-primary italic">
            — {nickname}
          </p>
        </BentoTile>

        <BentoTile
          variant="primary"
          className="flex flex-col justify-between gap-8"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="absolute -right-10 -bottom-14 w-56 fill-accent/35 md:w-60"
          >
            <path d="M50 50 L79.25 22.72 A40 40 0 1 1 66.27 13.46 Z" />
          </svg>
          <TileLabel className="text-on-primary/80">{tiles.school}</TileLabel>
          <div className="relative">
            <p className="font-display text-6xl leading-none font-semibold md:text-8xl">
              {school.short}
            </p>
            <p className="mt-2 text-lg md:text-xl">{school.name}</p>
            <p className="text-sm text-on-primary/80">
              {school.program} · {school.year}
            </p>
          </div>
        </BentoTile>

        {}
        <div className="grid grid-cols-3 gap-3 md:col-span-3 md:gap-4">
          {stats.map((stat, index) => (
            <BentoTile
              key={stat.id}
              variant={index === 1 ? "soft" : "surface"}
              padding="p-4 md:p-8"
              className="flex flex-col justify-between gap-4 md:min-h-50"
            >
              <TileLabel className="hidden text-label sm:block">
                {stat.caption}
              </TileLabel>
              <p className="flex flex-col items-start md:flex-row md:items-baseline md:gap-3">
                <span className="font-display text-5xl leading-none font-semibold text-primary md:text-[5rem]">
                  {stat.value}
                </span>
                <span className="text-sm text-text-muted md:text-xl">
                  {stat.label}
                </span>
              </p>
            </BentoTile>
          ))}
        </div>

        {}
        <BentoTile className="space-y-6 md:col-span-2">
          <div className="space-y-2">
            <TileLabel>{tiles.toolkit}</TileLabel>
            <h3 className="font-display text-xl font-semibold md:text-2xl">
              {tiles.toolkitTitle}
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6">
            {skillGroups.map((group) => (
              <div key={group.id} className="space-y-2.5">
                <h4 className="font-mono text-xs text-text-muted">
                  {group.title}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.id}>
                      <Tag>{skill.name}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </BentoTile>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 md:gap-4">
          <BentoTile variant="soft" className="space-y-1.5">
            <div aria-hidden="true" className="absolute right-8 bottom-4">
              {["size-48", "size-36", "size-24"].map((size) => (
                <span
                  key={size}
                  className={`absolute top-1/2 left-1/2 -translate-1/2 rounded-full border-[1.5px] border-primary/30 ${size}`}
                />
              ))}
            </div>
            <TileLabel>{tiles.location}</TileLabel>
            <p className="relative font-display text-xl font-semibold md:text-2xl">
              {location}
            </p>
            <p className="relative text-sm text-text-muted">{locationDetail}</p>
          </BentoTile>

          <BentoTile className="space-y-2.5">
            <TileLabel className="flex items-center gap-2 text-label">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              {tiles.currently}
            </TileLabel>
            <p className="md:text-lg">{currently}</p>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}

export default About;
