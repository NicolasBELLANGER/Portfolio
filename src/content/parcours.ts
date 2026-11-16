export type Parcours = {
  id: string;
  type: "formation" | "experience";
  title: string;
  place: string;
  period: string;
  description?: string;
};

export const parcours: Parcours[] = [
  {
    id: "innocean-cdd",
    type: "experience",
    title: "Développeur web — CDD (statut cadre)",
    place: "INNOCEAN France · plateformes Hyundai",
    period: "10/2026 — 12/2026",
    description:
      "Calculette TCO thermique vs électrique en Svelte intégrée à AEM, intégration de widgets tiers de support client, suivi des erreurs en production avec Sentry.",
  },
  {
    id: "innocean",
    type: "experience",
    title: "Développeur web front-end — Alternance",
    place: "INNOCEAN France · plateformes Hyundai",
    period: "09/2023 — 09/2026",
    description:
      "Comparateur de véhicules en Svelte et Node.js intégré à AEM, composants interactifs des pages modèles (carrousel 360°, Guide VE), personnalisation et A/B testing avec Dynamic Yield (+22 % de complétion du configurateur). Travail en Scrum avec les équipes marketing, UX et data.",
  },
  {
    id: "mastere",
    type: "formation",
    title: "Mastère Manager Développeur Full-Stack",
    place: "EFREI Paris-Panthéon-Assas",
    period: "2024 — 2026",
  },
  {
    id: "bachelor",
    type: "formation",
    title: "Bachelor Développeur Web et Application",
    place: "EFREI Paris-Panthéon-Assas",
    period: "2023 — 2024",
  },
  {
    id: "bts",
    type: "formation",
    title: "BTS Systèmes Numériques — Informatique et Réseaux",
    place: "Lycée Louis Armand",
    period: "2021 — 2023",
  },
  {
    id: "bac",
    type: "formation",
    title: "Baccalauréat Sciences de l'Ingénieur",
    place: "Lycée Gustave Eiffel",
    period: "2020",
  },
];