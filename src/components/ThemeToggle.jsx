import useTheme from "../hooks/useTheme.js";
import Icon from "./Icon.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="grid size-10 place-items-center rounded-full border border-line bg-surface transition hover:border-ink"
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} className="size-4.5" />
    </button>
  );
}
