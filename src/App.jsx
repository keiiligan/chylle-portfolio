import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsMarquee from "./components/SkillsMarquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import { navLinks } from "./data/navLinks";
import { useActiveSection } from "./hooks/useActiveSection";
import { useTheme } from "./hooks/useTheme";

const sectionIds = navLinks.map((link) => link.id);

function App() {
  const { isDark, toggleTheme } = useTheme();

  const activeId = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <Navbar activeId={activeId} isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Projects onOpenDetails={setSelectedProject} />
        <Contact />
      </main>
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
