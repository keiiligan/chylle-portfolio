import portrait from "../assets/kei-cutout.webp";

export const profile = {
  firstName: "Chylle",
  middleName: "Nakeisha",
  lastName: "Iligan",
  nickname: "Kei",
  role: "IT Student — Front-End & UI/UX",
  tagline: "Designing calm interfaces and building them, one leap at a time.",
  bio: "Based in Parañaque, I'm a 2nd-year BSIT student at Asia Pacific College who designs in Figma and builds in React. I like turning messy ideas into interfaces that feel calm and obvious, whether that means teaching sign language or helping you pick tonight's movie.",
  location: "Parañaque, PH",
  locationDetail: "Philippines · UTC+8",
  school: {
    short: "APC",
    name: "Asia Pacific College",
    program: "BSIT",
    year: "2nd year",
  },
  currently: "Building this portfolio with React, Vite & Tailwind CSS.",
  email: "chylleiligan13@gmail.com",
  githubUsername: "keiiligan",
  portrait,
  portraitAlt: "Chylle Nakeisha Iligan smiling, wearing a graduation toga",
};

export const fullName = `${profile.firstName} ${profile.middleName} ${profile.lastName}`;
