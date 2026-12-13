import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsMarquee from "./components/SkillsMarquee";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Projects />
        {}
        <div className="h-[40vh]" />
      </main>
    </>
  );
}

export default App;
