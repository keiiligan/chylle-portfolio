function Tag({ children }) {
  return (
    <span className="inline-block rounded-full bg-soft px-3 py-1.5 font-mono text-xs leading-4 text-chip-text">
      {children}
    </span>
  );
}

export default Tag;
