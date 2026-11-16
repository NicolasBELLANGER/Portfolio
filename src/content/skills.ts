export type Skill = {
    id: string;
    name: string;
    stack: string[];
}

export const skills : Skill[] = [
    {
        id: "frontend",
        name: "Développement Frontend",
        stack: ["HTML", "CSS / Sass", "JavaScript", "TypeScript", "React", "Svelte", "Web Components"]
    },
    {
        id: "backend",
        name: "Développement Backend",
        stack: ["Node.js", "Express", "Supabase"]
    },
    {
        id: "database",
        name: "Base de Données",
        stack: ["MongoDB", "PostgreSQL"]
    },
    {
        id: "devops",
        name: "DevOps & CMS",
        stack: ["Docker", "CI/CD", "Git", "Sentry", "AEM"]
    },
    {
        id: "marketing",
        name: "Personnalisation & Analytics",
        stack: ["Dynamic Yield", "A/B testing", "Analytics"]
    },
    {
        id: "workflow",
        name: "Méthodes & Outils",
        stack: ["Scrum", "Jira", "Cursor", "Claude Code"]
    },
    {
        id: "design",
        name: "Design",
        stack: ["Figma", "Photoshop"]
    },
    {
        id: "mobile",
        name: "Développement Mobile",
        stack: ["Flutter"]
    }
]