export default function SectionLabel({ number, children }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-muted">
      <span className="text-accent-ink">({number})</span>
      <span className="h-px w-10 bg-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
