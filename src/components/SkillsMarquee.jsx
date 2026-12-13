import { marqueeSkills } from "../data/skills";

function SkillsMarquee() {
  const loop = [...marqueeSkills, ...marqueeSkills];

  return (
    <div aria-hidden="true" className="overflow-hidden bg-primary py-4 md:py-5">
      <ul className="flex w-max animate-marquee items-center gap-6 motion-reduce:animate-none md:gap-8">
        {loop.map((skill, index) => (
          <li
            key={`${skill}-${index}`}
            className="flex items-center gap-6 md:gap-8"
          >
            <span className="font-display text-xl font-semibold whitespace-nowrap text-on-primary italic md:text-2xl">
              {skill}
            </span>
            <span className="size-2 rounded-full bg-accent" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillsMarquee;
