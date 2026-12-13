function SectionHeading({ id, label, title, intro }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="space-y-4">
        <p className="font-mono text-xs tracking-widest text-label uppercase md:text-sm">
          {label}
        </p>
        <h2
          id={id}
          className="max-w-xl font-display text-[2.125rem] leading-10 font-semibold tracking-tight md:text-6xl md:leading-[1.1]"
        >
          {title.before}
          <em className="text-primary">{title.accent}</em>
          {title.after}
        </h2>
      </div>
      {intro && (
        <p className="max-w-sm text-text-muted md:text-right">{intro}</p>
      )}
    </div>
  );
}

export default SectionHeading;
