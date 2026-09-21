export type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  projectUrl?: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "comparateur",
    title: "Comparateur de véhicules",
    description:
      "Widget Svelte autonome intégré à un CMS d'entreprise, buildé et déployé indépendamment du cycle de release du CMS.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Svelte 5", "TypeScript", "Node", "AEM"],
    projectUrl: "https://www.hyundai.com/fr/fr/comparateur-voiture.html",
  },
  {
    id: "carrousel",
    title: "Carrousel 360° véhicule",
    description:
      "Web component affichant une rotation complète du véhicule à partir d'images servies par CDN, avec chargement progressif.",
    imageUrl: "/img/Hyundai_logo.jpg",
    stack: ["Web Components", "JavaScript", "Performance"],
    projectUrl: "",
  },
  {
    id: "norra",
    title: "Norra, Application de partage de dépenses",
    description:
      "Application mobile de partage de dépenses dont chaque solde est décomposable dépense par dépense. Conception produit et développement.",
    imageUrl: "/img/Norra_homepage.png",
    stack: ["Flutter", "Supabase", "PostgreSQL"],
  },
];