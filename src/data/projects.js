export const projects = [
  {
    id: "jelly-aid",
    title: "Jelly-Aid",
    course: "UI/UX, Emerging Tech, Programming",
    meta: "UI/UX, Emerging Tech, Programming · Team project",
    featured: true,
    image: null,
    summary:
      "A sign-language learning website we rebuilt in React. Course tabs with live search, sign-up forms with validation, quizzes that unlock levels, and a camera page that recognizes hand gestures.",
    tags: ["React", "Vite", "Tailwind", "MediaPipe", "Team"],
    categories: ["react", "team"],
    liveUrl: "https://keiiligan.github.io/jelly-aid/",
    codeUrl: "https://github.com/keiiligan/jelly-aid",
    role: "Programmer",
    team: "Del Rosario, Iligan, Manrique, and Perono",
    caseStudy: {
      problem:
        "Sign language is hard to practice alone. Videos show you the signs, but they can't tell you whether your own hand shape is right.",
      process:
        "We started from user research in UI/UX, mapped the flows, then rebuilt the site in React + Vite + Tailwind: course tabs with live search, validated sign-up forms, and quizzes that unlock the next level.",
      teamwork:
        "Kei — I mainly worked on the Camera page, implementing the MediaPipe hand tracking functionality.",
      challenge:
        "Recognizing hand gestures in real time, right in the browser, with MediaPipe hand landmarks. It was hard to learn sign language all by yourself without any lessons or practice cameras, so we figured out that we could build an application wherein you can practice sign language by yourself and get feedback on your hand gestures.",
    },
  },
  {
    id: "webprog-exercises",
    title: "WebProg Exercises",
    course: "WEBPROG",
    meta: "WEBPROG · Solo · Coursework",
    featured: false,
    image: null,
    summary:
      "HTML, CSS and JavaScript exercises from my Web Programming class, from layouts to DOM events.",
    tags: ["HTML", "CSS", "JavaScript"],
    categories: ["html"],
    liveUrl: null,
    codeUrl: "https://github.com/keiiligan/WEBPROG",
    role: "Solo",
    team: "Just me",
    caseStudy: {
      problem:
        "Learn the building blocks of the web by hand, before using any framework.",
      process:
        "Weekly exercises: semantic HTML first, then CSS layout (Flexbox and Grid), then JavaScript for interactivity. My own versions live in the WEPROG_KEI repo.",
      teamwork:
        "Solo coursework, reviewed by my instructor. [TODO: Kei — any peer reviews?]",
      challenge:
        "[TODO: Kei — the exercise that took the longest, and what finally made it click.]",
    },
  },
  {
    id: "webprog-project",
    title: "WebProg Project",
    course: "WEBPROG",
    meta: "WEBPROG · Final project",
    featured: false,
    image: null, // TODO: Kei — optional screenshot (see the jelly-aid comment)
    summary:
      "A multi-page website that pulls my WebProg lessons together into one complete project. [TODO: Kei — one line on what it does.]",
    tags: ["HTML", "CSS", "JavaScript"],
    categories: ["html"],
    liveUrl: null,
    codeUrl: "https://github.com/keiiligan/WEBPROJECT",
    role: "[TODO: Kei — your role]",
    team: "[TODO: Kei — solo or team?]",
    caseStudy: {
      problem: "[TODO: Kei — what the site is for and who it helps.]",
      process:
        "Planned the pages and layout first, then built them with semantic HTML, responsive CSS and vanilla JavaScript.",
      teamwork:
        "[TODO: Kei — how you worked with others, or how you planned it solo.]",
      challenge:
        "[TODO: Kei — the hardest bug or layout and how you fixed it.]",
    },
  },
  {
    id: "it251-react-demo",
    title: "IT251 React Demo",
    course: "IT251",
    meta: "IT251 · Class demo",
    featured: false,
    image: null, // TODO: Kei — optional screenshot (see the jelly-aid comment)
    summary:
      "A small React app that practices components, props, state and rendering lists with .map().",
    tags: ["React", "Vite", "JavaScript"],
    categories: ["react"],
    liveUrl: null,
    codeUrl: "https://github.com/keiiligan/IT251-React-Demo",
    role: "Solo",
    team: "Just me",
    caseStudy: {
      problem: "Move from plain JavaScript to thinking in components.",
      process:
        "Split the UI into small components, passed data down with props, and used useState for interactive parts.",
      teamwork:
        "Class demo. [TODO: Kei — anything you presented or got feedback on.]",
      challenge:
        "[TODO: Kei — for example, understanding when a component re-renders, and how you figured it out.]",
    },
  },
];

// The filter pills on the Projects page
export const projectFilters = [
  { id: "all", label: "All" },
  { id: "react", label: "React" },
  { id: "html", label: "HTML · CSS · JS" },
  { id: "team", label: "Team" },
];
