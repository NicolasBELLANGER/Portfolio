export type Project = {
  id: string;
  title: string;
  context: string;
  description: string;
  result?: string;
  imageUrl: string;
  projectUrl?: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "comparateur",
    title: "Comparateur de véhicules",
    context: "Hyundai France · INNOCEAN",
    description:
      "Conception et développement du comparateur du site Hyundai France, de l'interface à son API Node.js. Widget Svelte autonome intégré au CMS AEM, buildé et déployé indépendamment du cycle de release du CMS.",
    result: "Suivi des erreurs en production mis en place avec Sentry.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Svelte 5", "TypeScript", "Node.js", "AEM", "Sentry"],
    projectUrl: "https://www.hyundai.com/fr/fr/comparateur-voiture.html",
  },
  {
    id: "ab-testing",
    title: "Personnalisation et A/B testing du configurateur",
    context: "Hyundai France · INNOCEAN",
    description:
      "Mise en place de scénarios de personnalisation et de tests A/B sur le tunnel du configurateur avec Dynamic Yield, en lien avec les équipes marketing, UX et data.",
    result: "+22 % de taux de complétion du configurateur.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Dynamic Yield", "JavaScript", "A/B testing"],
  },
  {
    id: "calculette-tco",
    title: "Calculette TCO thermique vs électrique",
    context: "Hyundai France · INNOCEAN",
    description:
      "Calculette comparant le coût total de possession d'un véhicule thermique et d'un véhicule électrique, développée en Svelte et intégrée à AEM, avec suivi analytics des interactions.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Svelte", "AEM", "Analytics"],
  },
  {
    id: "carrousel",
    title: "Carrousel 360° et Guide VE",
    context: "Hyundai France · INNOCEAN",
    description:
      "Composants interactifs des pages modèles : un web component affichant une rotation complète du véhicule à partir d'images servies par CDN, avec chargement progressif, et le Guide du véhicule électrique.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Web Components", "JavaScript", "Performance"],
  },
  {
    id: "norra",
    title: "Norra — application de partage de dépenses",
    context: "Projet personnel",
    description:
      "Les applications de partage de dépenses ne me convenaient plus, alors j'ai écrit la mienne : chaque solde est décomposable dépense par dépense. Conception produit et développement de bout en bout.",
    imageUrl: "/img/flutter_logo.png",
    stack: ["Flutter", "Supabase", "PostgreSQL"],
  },
];
