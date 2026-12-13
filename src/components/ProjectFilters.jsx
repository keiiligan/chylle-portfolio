import Icon from "./Icon";

function ProjectFilters({
  categories,
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
  filterLabel,
  searchLabel,
  searchPlaceholder,
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
      <div
        role="group"
        aria-label={filterLabel}
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
              className={`min-h-12 rounded-full px-5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-on-primary"
                  : "border border-border text-text hover:bg-soft"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 sm:w-72">
        <label htmlFor="project-search" className="text-sm font-medium">
          {searchLabel}
        </label>
        <div className="relative">
          <Icon
            name="search"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-text-muted"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="min-h-12 w-full rounded-xl border-[1.5px] border-border bg-surface py-3 pr-4 pl-11 text-base placeholder:text-text-muted"
          />
        </div>
      </div>
    </div>
  );
}

export default ProjectFilters;
