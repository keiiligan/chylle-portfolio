import { sections } from "../data/sections";
import BrowserFrame from "./BrowserFrame";
import Button from "./Button";
import Icon from "./Icon";
import Tag from "./Tag";

function FeaturedProject({ project, number, total, onOpenDetails }) {
  const { title, details, course, tech, liveUrl, image } = project;
  const { featuredBadge, liveLabel, detailsLabel, screenshotAlt } =
    sections.projects;

  const pad = (value) => String(value).padStart(2, "0");

  return (
    <article className="grid overflow-hidden rounded-3xl border border-divider bg-surface shadow-card lg:grid-cols-[1.17fr_1fr]">
      {}
      <div className="relative flex min-h-72 flex-col justify-end overflow-hidden bg-soft px-6 pt-20 sm:px-12 lg:px-14">
        <div
          className="absolute top-1/2 left-1/2 size-[30rem] -translate-1/2 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute top-[58%] left-1/2 size-[32rem] -translate-1/2 rounded-full border border-primary/30"
          aria-hidden="true"
        />
        <div
          className="absolute top-[58%] left-1/2 size-[24rem] -translate-1/2 rounded-full border border-primary/20"
          aria-hidden="true"
        />

        <div className="absolute top-5 left-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-sm font-medium text-on-primary">
            <Icon name="star" className="size-3.5 fill-current" />
            {featuredBadge}
          </span>
          <span className="inline-flex items-center rounded-full bg-surface px-3 font-mono text-xs text-chip-text">
            {course}
          </span>
        </div>

        <BrowserFrame
          image={image}
          alt={`${screenshotAlt} ${title}`}
          className="relative"
        />
      </div>

      {}
      <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-12">
        <p className="font-mono text-sm text-text-muted">
          {pad(number)} / {pad(total)}
        </p>
        <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h3>
        <p className="text-lg leading-relaxed text-text-muted">{details}</p>

        <ul className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button href={liveUrl} target="_blank" rel="noreferrer">
            {liveLabel}
            <Icon name="external" className="size-4" />
          </Button>
          <Button variant="secondary" onClick={() => onOpenDetails(project)}>
            {detailsLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default FeaturedProject;
