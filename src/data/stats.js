import { projects } from "./projects";
import { skillGroups } from "./skills";

const languageCount = skillGroups.find((group) => group.id === "languages")
  .skills.length;

export const stats = [
  {
    id: "projects",
    caption: "// Shipped",
    value: projects.length,
    label: "projects live",
  },
  { id: "years", caption: "// Coding for", value: 4, label: "years" },
  {
    id: "languages",
    caption: "// Speaking",
    value: languageCount,
    label: "languages",
  },
];
