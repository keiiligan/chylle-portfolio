import { useEffect, useState } from "react";
import { navLinks } from "../data/navLinks";
import { socials } from "../data/socials";
import { sections } from "../data/sections";
import FrogMark from "./FrogMark";
import Button from "./Button";
import IconButton from "./IconButton";

function Navbar({ activeId = null, isDark = false, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const { cta } = sections.nav;

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40">
      {}
      <div className="bg-bg/70 backdrop-blur-lg">
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-22 md:px-6"
        >
          <a
            href="#top"
            aria-label="Chylle, back to top"
            className="flex items-center gap-2.5"
            onClick={closeMenu}
          >
            <FrogMark className="size-7 md:size-8" />
            <span className="font-display text-2xl font-semibold">
              chylle<span className="text-accent">.</span>
            </span>
          </a>

          {}
          <ul className="hidden items-center gap-1 rounded-full border border-divider bg-surface/75 p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = link.id === activeId;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 font-medium transition-colors hover:text-primary after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:rounded-full after:bg-ring after:transition-transform ${
                      isActive
                        ? "text-primary after:scale-x-100"
                        : "after:scale-x-0"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
            <IconButton
              icon={isDark ? "sun" : "moon"}
              label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={onToggleTheme}
            />
            <Button href={cta.href} className="max-md:hidden">
              {cta.label}
            </Button>
            <IconButton
              icon={isMenuOpen ? "close" : "menu"}
              label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="md:hidden"
            />
          </div>
        </nav>
      </div>

      {}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden">
          <div
            aria-hidden="true"
            className="fixed inset-0 top-16 z-30 bg-overlay/60"
            onClick={closeMenu}
          />
          <div className="fixed inset-x-0 top-16 z-40 rounded-b-[28px] bg-surface px-6 pt-2 pb-7 shadow-card-hover">
            <ul>
              {navLinks.map((link) => {
                const isActive = link.id === activeId;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center gap-3 border-b border-divider py-4 text-2xl font-medium ${
                        isActive ? "text-primary" : ""
                      }`}
                    >
                      <span
                        className={`h-6 w-1 rounded-full ${isActive ? "bg-ring" : "bg-transparent"}`}
                      />
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex gap-2">
              {socials.map((social) => (
                <IconButton
                  key={social.id}
                  icon={social.icon}
                  label={social.label}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                />
              ))}
            </div>

            <Button href={cta.href} onClick={closeMenu} className="mt-5 w-full">
              {cta.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
