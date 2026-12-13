function BrowserFrame({ image, alt, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-t-xl border border-b-0 border-divider bg-bg shadow-card ${className}`}
    >
      {}
      <div
        className="flex h-6 items-center gap-1.5 border-b border-divider bg-surface px-3"
        aria-hidden="true"
      >
        <span className="size-1.5 rounded-full bg-blush" />
        <span className="size-1.5 rounded-full bg-accent" />
        <span className="size-1.5 rounded-full bg-primary" />
      </div>

      {image ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      ) : (
        <div className="aspect-[16/10] space-y-2 p-4" aria-hidden="true">
          <div className="h-1.5 w-3/5 rounded-full bg-divider" />
          <div className="h-1.5 w-2/5 rounded-full bg-divider" />
          <div className="mt-4 h-1/2 rounded-lg bg-soft" />
          <div className="h-1.5 w-3/4 rounded-full bg-divider" />
        </div>
      )}
    </div>
  );
}

export default BrowserFrame;
