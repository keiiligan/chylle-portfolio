import { useEffect, useRef } from "react";
import { sections } from "../data/sections";
import BrowserFrame from "./BrowserFrame";
import Button from "./Button";
import Icon from "./Icon";
import IconButton from "./IconButton";
import Tag from "./Tag";

function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const openedFrom = document.activeElement;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      openedFrom?.focus();
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { title, details, course, tech, liveUrl, repoUrl, image, featured } =
    project;
  const { featuredBadge, liveLabel, screenshotAlt, modal } = sections.projects;

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-end justify-center bg-overlay/60 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] bg-surface px-5 pt-3 pb-6 shadow-card-hover sm:rounded-3xl sm:p-7"
      >
        {}
        <div
          className="mx-auto mb-4 h-1 w-10 rounded-full bg-divider sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-sm font-medium text-on-primary">
                <Icon name="star" className="size-3.5 fill-current" />
                {featuredBadge}
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-soft px-3 py-1.5 font-mono text-xs text-chip-text uppercase">
              {course}
            </span>
          </div>
          <IconButton
            ref={closeButtonRef}
            icon="close"
            label={modal.closeLabel}
            onClick={onClose}
            className="border-primary"
          />
        </div>

        <div className="relative mt-5 overflow-hidden rounded-2xl bg-soft px-8 pt-10 sm:px-12">
          <div
            className="absolute top-0 left-1/2 size-72 -translate-1/2 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <BrowserFrame
            image={image}
            alt={`${screenshotAlt} ${title}`}
            className="relative"
          />
        </div>

        <h2
          id="project-modal-title"
          className="mt-6 font-display text-4xl font-semibold tracking-tight"
        >
          {title}
        </h2>
        <p className="mt-3 leading-relaxed text-text-muted">{details}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="mr-1 font-mono text-xs tracking-widest text-label uppercase">
            {modal.techLabel}
          </p>
          <ul className="flex flex-wrap gap-2">
            {tech.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={liveUrl} target="_blank" rel="noreferrer">
            {liveLabel}
            <Icon name="external" className="size-4" />
          </Button>
          <Button
            href={repoUrl}
            variant="secondary"
            target="_blank"
            rel="noreferrer"
          >
            {modal.codeButton}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
