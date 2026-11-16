import { useEffect, useState } from "react";

// Révèle chaque élément [data-reveal] quand il entre dans l'écran.
// Le décalage éventuel se règle en CSS via --reveal-delay.
export function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Surligne dans la navigation la section actuellement au milieu de l'écran.
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",");
    const inView = new Set<string>();

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        }
        // Le parcours est imbriqué dans « À propos » : on garde la plus profonde
        const current = [...sectionIds].reverse().find(id => inView.has(id));
        setActive(current ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}