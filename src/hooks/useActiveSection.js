import { useEffect, useRef, useState } from "react";

export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null);

  const visibleRef = useRef(new Set());

  useEffect(() => {
    const visible = visibleRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });

        setActiveId(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
      visible.clear();
    };
  }, [ids]);

  return activeId;
}
