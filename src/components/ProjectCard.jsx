import { sections } from "../data/sections";
import BrowserFrame from "./BrowserFrame";
import Icon from "./Icon";
import IconButton from "./IconButton";
import Tag from "./Tag";

function ProjectCard({ project, onOpenDetails }) {
  const { title, description, course, tech, liveUrl, repoUrl, image } = project;
  const { liveLabel, codeLabel, detailsLabel, screenshotAlt } =
    sections.projects;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-divider bg-surface shadow-card transition-[box-shadow,translate] duration-300 hover:shadow-card-hover motion-safe:hover:-translate-y-1">
      {}
      <div className="relative h-52 overflow-hidden bg-soft px-7 pt-12">
        <span className="absolute top-3 left-3 rounded-full bg-surface px-3 py-1.5 font-mono text-xs text-chip-text uppercase">
          {course}
        </span>
        <BrowserFrame image={image} alt={`${screenshotAlt} ${title}`} />
      </div>

      {}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-2xl font-semibold tracking-tight">
          {title}
        </h3>
        <p className="leading-relaxed text-text-muted">{description}</p>

        <ul className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>

        {}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-full font-semibold text-primary"
          >
            {detailsLabel}
            <span className="sr-only">: {title}</span>
            <Icon
              name="arrow-right"
              className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
            />
          </button>

          <div className="flex gap-2">
            <IconButton
              icon="external"
              label={`${liveLabel}: ${title}`}
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
            />
            <IconButton
              icon="github"
              label={`${codeLabel}: ${title}`}
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
