function FrogMark({ className = "size-8" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="20" cy="25" rx="17" ry="12" className="fill-primary" />
      <circle cx="12" cy="14" r="6.5" className="fill-primary" />
      <circle cx="28" cy="14" r="6.5" className="fill-primary" />
      <circle cx="12" cy="13.5" r="2.6" className="fill-bg" />
      <circle cx="28" cy="13.5" r="2.6" className="fill-bg" />
      <path
        d="M14 27q6 4.5 12 0"
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="stroke-bg"
      />
    </svg>
  );
}

export default FrogMark;
