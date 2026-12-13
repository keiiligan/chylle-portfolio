export const sections = {
  nav: {
    cta: { label: "Let's talk", href: "#contact" },
  },
  hero: {
    primaryCta: { label: "View my work", href: "#projects" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
    projectsCard: { title: "Projects", subtitle: "shipped & live" },
  },
  about: {
    label: "01 — About",
    title: {
      before: "Calm by design, ",
      accent: "careful",
      after: " in code.",
    },
    intro:
      "A quick look at who I am, where I study, and the tools I reach for.",
    tiles: {
      bio: "// Who I am",
      school: "// Studying at",
      toolkit: "// Toolkit",
      toolkitTitle: "What I build with",
      location: "// Based in",
      currently: "// Currently",
    },
  },
  projects: {
    label: "02 — Selected work",
    title: { before: "Things I've ", accent: "built", after: "." },
    filterLabel: "Filter projects by category",
    searchLabel: "Search projects",
    searchPlaceholder: "Search by name or tech…",
    emptyMessage: "No projects match your search. Try another word or filter.",
    featuredBadge: "Featured",
    liveLabel: "Visit live site",
    codeLabel: "View code on GitHub",
    detailsLabel: "View details",
    screenshotAlt: "Screenshot of",
  },
  contact: {
    label: "03 — Contact",
    title: { before: "Let's make something ", accent: "together", after: "." },
    text: "Have a project, a question, or just want to say hi? My inbox is always open.",
    successMessage:
      "Thanks! Your email app should open with your message ready to send.",
  },
  footer: {
    credit: "Designed in Figma · Built with React, Vite & Tailwind CSS",
  },
};
