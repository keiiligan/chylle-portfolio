export default function Tag({ children }) {
  return (
    <li className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted uppercase">
      {children}
    </li>
  );
}
