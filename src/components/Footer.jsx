import { fullName, profile } from "../data/profile";
import { navLinks } from "../data/navLinks";
import { sections } from "../data/sections";
import { socials } from "../data/socials";
import FrogMark from "./FrogMark";
import Icon from "./Icon";

const year = new Date().getFullYear();

function Footer() {
  const { credit, navLabel, backToTop } = sections.footer;

  const externalLinks = socials.filter((social) => social.id !== "email");
  const wordmark = profile.firstName.toLowerCase();

  return (
    <footer className="border-t border-divider">
      <div className="mx-auto max-w-6xl px-6 pt-12 md:pt-16">
        {}
        <div className="grid grid-cols-[1fr_auto] items-center gap-y-8 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex items-center gap-2.5 justify-self-start"
          >
            <FrogMark className="size-7" />
            <span className="font-display text-2xl font-semibold">
              {wordmark}
              <span className="text-accent">.</span>
            </span>
          </a>

          <nav
            aria-label={navLabel}
            className="order-last col-span-2 md:order-none md:col-span-1"
          >
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm font-medium transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {externalLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary"
                  >
                    {link.label}
                    <Icon name="external" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {}
          <a
            href="#top"
            aria-label={backToTop}
            className="group justify-self-end pt-3"
          >
            <span className="relative flex size-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-card transition-transform motion-safe:group-hover:animate-bounce">
              <span
                className="absolute -top-2.5 left-1.5 flex size-5 items-center justify-center rounded-full bg-primary"
                aria-hidden="true"
              >
                <span className="size-2 rounded-full bg-bg" />
              </span>
              <span
                className="absolute -top-2.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-primary"
                aria-hidden="true"
              >
                <span className="size-2 rounded-full bg-bg" />
              </span>
              <Icon name="arrow-up" className="size-5" />
            </span>
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-sm text-text-muted md:flex-row md:justify-between">
          <p>
            © {year} {fullName}
          </p>
          <p>{credit}</p>
        </div>
      </div>

      {}
      <div
        className="mx-auto max-w-6xl overflow-hidden px-6"
        aria-hidden="true"
      >
        <p className="translate-y-[20%] font-display text-[30vw] leading-[0.8] font-semibold tracking-tighter text-divider italic select-none lg:text-[18rem]">
          {wordmark}.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
