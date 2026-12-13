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
    modal: {
      closeLabel: "Close project details",
      techLabel: "// Tech used",
      codeButton: "View code",
    },
  },
  contact: {
    label: "03 — Contact",
    title: { before: "Let's make something ", accent: "together", after: "." },
    text: "Have a project, a question, or just want to say hi? My inbox is always open.",
    successMessage:
      "Thanks! Your email app should open with your message ready to send.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project…",
      submitLabel: "Send message",
      subjectPrefix: "Portfolio message from",
      fallbackText: "No email app opened? Write to me directly at",
      errors: {
        nameRequired: "Please enter your name.",
        emailRequired: "Please enter your email.",
        emailInvalid: "That email doesn’t look right. Try name@example.com.",
        messageRequired: "Please write a message.",
        messageTooShort: "Please write at least 10 characters.",
      },
    },
  },
  footer: {
    credit: "Designed in Figma · Built with React, Vite & Tailwind CSS",
    navLabel: "Footer",
    backToTop: "Back to top",
  },
};
