const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-semibold transition disabled:opacity-50";

const variants = {
  primary: "bg-accent text-on-accent hover:brightness-110",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-page",
};

export default function buttonClasses(variant = "primary") {
  return `${base} ${variants[variant]}`;
}
