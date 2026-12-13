import jellyAidImage from "../assets/projects/jelly-aid.webp";

export const projects = [
  {
    id: "jelly-aid",
    title: "Jelly-aid",
    description:
      "A sign language learning website, designed in my UI/UX class and rebuilt with React, Vite and Tailwind CSS.",
    details:
      "A sign language learning website. I designed it in Figma for my USERDES class, then rebuilt it with React, Vite and Tailwind CSS for WebProg, turning a static prototype into a working, responsive site.",
    category: "School",
    course: "USERDES + WEBPROG",
    tech: ["React", "Vite", "Tailwind CSS"],
    liveUrl: "https://keiiligan.github.io/jelly-aid/",
    repoUrl: "https://github.com/keiiligan/jelly-aid",
    image: jellyAidImage,
    featured: true,
  },
  {
    id: "toy-story-blog",
    title: "Toy Story Blog",
    description:
      "A fan blog about the toys of Toy Story, from Woody and Buzz to Jessie, Mr. Potato Head and the rest of Andy's room.",
    details:
      "A fan blog for my WebProg class about the toys of Toy Story: Woody, Buzz, Jessie, Mr. Potato Head and the rest of Andy's room. Built with plain HTML, CSS and JavaScript.",
    category: "School",
    course: "WEBPROG",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://keiiligan.github.io/Toys-Story-Blog/",
    repoUrl: "https://github.com/keiiligan/Toys-Story-Blog",
    image: null,
    featured: false,
  },
  {
    id: "outsync",
    title: "OutSync",
    description:
      "A team tracker that shows who's working on what in our OutSystems project, so no task falls through the cracks.",
    details:
      "I built this to help my RPA System team organize who is working on which part of our OutSystems project. Plain HTML, CSS and JavaScript.",
    category: "Personal",
    course: "RPA TEAM TOOL",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://keiiligan.github.io/OutSync/",
    repoUrl: "https://github.com/keiiligan/OutSync",
    image: null,
    featured: false,
  },
  {
    id: "watchlist",
    title: "Watchlist",
    description:
      "One place to find movies and series worth watching, instead of scrolling through Netflix, Prime, HBO and Disney+ one by one.",
    details:
      "Instead of scrolling through Prime, HBO, Netflix or Disney+, you can find movies or series you would enjoy in one place. A personal project in HTML, CSS and JavaScript.",
    category: "Personal",
    course: "PERSONAL",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://keiiligan.github.io/watchlist/",
    repoUrl: "https://github.com/keiiligan/watchlist",
    image: null,
    featured: false,
  },
];

export const projectCategories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
