import { useMemo, useState } from "react";
import { projects, projectCategories } from "../data/projects";
import { sections } from "../data/sections";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import ProjectFilters from "./ProjectFilters";
import SectionHeading from "./SectionHeading";

function Projects({ onOpenDetails = () => {} }) {
  const {
    label,
    title,
    filterLabel,
    searchLabel,
    searchPlaceholder,
    emptyMessage,
  } = sections.projects;

  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const search = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;

      const searchableText = [project.title, ...project.tech]
        .join(" ")
        .toLowerCase();
      const matchesSearch = searchableText.includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const featured = visibleProjects.find((project) => project.featured);
  const others = visibleProjects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="projects-title" label={label} title={title} />
        <ProjectFilters
          categories={projectCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          query={query}
          onQueryChange={setQuery}
          filterLabel={filterLabel}
          searchLabel={searchLabel}
          searchPlaceholder={searchPlaceholder}
        />
      </div>

      <div className="mt-10 space-y-6 md:mt-12">
        {featured && (
          <FeaturedProject
            project={featured}
            number={projects.indexOf(featured) + 1}
            total={projects.length}
            onOpenDetails={onOpenDetails}
          />
        )}

        {others.length > 0 && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {}
            {others.map((project) => (
              <li key={project.id} className="sm:max-lg:last:odd:col-span-2">
                <ProjectCard project={project} onOpenDetails={onOpenDetails} />
              </li>
            ))}
          </ul>
        )}

        {visibleProjects.length === 0 && (
          <p
            role="status"
            className="rounded-3xl border border-dashed border-border p-10 text-center text-text-muted"
          >
            {emptyMessage}
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
