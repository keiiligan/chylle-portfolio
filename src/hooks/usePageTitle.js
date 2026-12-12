import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Kei Iligan`
      : "Kei Iligan · Web Developer & UI Designer";
  }, [title]);
}
