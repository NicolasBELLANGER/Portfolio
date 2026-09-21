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
    id: "innocean",
    type: "experience",
    title: "Alternance développeur full-stack",
    place: "INNOCEAN France · plateformes Hyundai",
    period: "2023 — 2026",
    description:
      "Développement des modules interactifs du site Hyundai France : comparateur de véhicules, guide électrique, carrousel 360°. Tests A/B sur le tunnel de configuration, avec +22 % de taux de complétion.",
  },
  {
    id: "mastere",
    type: "formation",
    title: "Mastère Manager Développeur Full-Stack",
    place: "EFREI Paris",
    period: "2024 — 2026",
  },
  {
    id: "bachelor",
    type: "formation",
    title: "Bachelor Développeur Web et Application",
    place: "EFREI Paris",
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