# Portfolio — Nicolas Bellanger

Site personnel one-page de développeur full-stack : projets, parcours, compétences et contact.

**En ligne :** [TON_URL](https://TON_URL)

---

## Stack

| Brique | Choix |
|---|---|
| Build | Vite |
| UI | React + TypeScript |
| Styles | SCSS, nomenclature BEM |
| Typographie | Bricolage Grotesque (titres), polices système (texte) |
| Hébergement | statique — [Vercel / VPS] |

Aucune dépendance d'interface : pas de router, pas de librairie de composants, pas de framework CSS.

---

## Démarrer

```bash
npm install
npm run dev        # serveur de développement
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

---

## Structure

```
src/
├── components/
│   ├── NavBar/        # navigation par ancres + menu mobile
│   ├── Hero/
│   ├── Project/       # section projets + ProjectItem
│   ├── AboutMe/       # présentation + frise du parcours
│   ├── Parcours/
│   ├── Skills/        # section compétences + SkillItem
│   ├── Contact/
│   ├── Footer/
│   └── ThemeToggle/
├── content/           # données typées : projets, compétences, parcours
├── hooks/
│   └── useReveal.ts   # apparition au scroll + section active de la nav
├── index.css          # reset, tokens de couleur, thèmes
└── main.tsx
public/
├── img/               # captures et photo, en WebP
└── CV-Nicolas-Bellanger-Developpeur-Full-Stack.pdf
```

Chaque composant vit dans son dossier avec son fichier `.scss`. Le contenu est séparé de l'affichage : ajouter un projet revient à ajouter un objet dans `src/content/projects.ts`.

---

## Choix techniques

**Navigation par ancres, sans router.** Le site tient sur une seule page. Des liens `#section` natifs suffisent, avec `scroll-margin-top` pour compenser la barre de navigation fixe. Un router aurait ajouté du poids et une configuration serveur pour rien.

**BEM plutôt que CSS Modules.** Sans scoping automatique, les classes doivent être uniques. La convention `bloc__element--modificateur` garantit l'absence de collision tout en gardant des noms lisibles dans l'inspecteur.

**Design tokens en variables CSS.** Couleurs, polices et dimensions sont déclarées une fois dans `:root`. Le thème sombre redéfinit uniquement les tokens de couleur ; aucun composant n'a de couleur en dur.

**Thème du système par défaut, modifiable au clic.** Le thème est porté par un attribut `data-theme` sur `<html>`. Sans choix enregistré, il suit `prefers-color-scheme` ; le choix fait avec le bouton est mémorisé dans `localStorage`. Un script inline dans `index.html` l'applique avant le premier rendu, pour éviter le flash de thème au chargement.

**Apparition au scroll avec `IntersectionObserver`.** Le hook `useRevealOnScroll` observe tous les éléments marqués `data-reveal` avec un seul observer et révèle chacun une seule fois. Le même mécanisme (`useActiveSection`) met en évidence la section courante dans la navigation. Les animations CSS pilotées par le scroll (`animation-timeline`) ont été écartées : leur support navigateur est encore incomplet.

**Aucun appel réseau externe.** Polices et images sont servies depuis le site lui-même, sans CDN tiers.

---

## Accessibilité et performance

- Un seul `<h1>`, hiérarchie de titres continue, repères `<nav>`, `<main>`, `<footer>`
- Navigation clavier complète, anneau de focus visible
- Menu mobile piloté par `aria-expanded` et `aria-controls`, fermable avec Échap ou par un clic extérieur
- Animations désactivées avec `prefers-reduced-motion`

---

## Contact

[bellanger.nicolas.pro@gmail.com](mailto:bellanger.nicolas.pro@gmail.com) · [LinkedIn](https://www.linkedin.com/in/nicolas-bellanger-2803b0232) · [GitHub](https://github.com/NicolasBELLANGER)
