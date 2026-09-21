export type Skill = {
    id: string;
    name: string;
    stack: string[];
}

export const skills : Skill[] = [
    {
        id: "frontend",
        name: "Développement Frontend",
        stack: ["HTML", "CSS", "JavaScript", "React", "Svelte"]
    },
    {
        id: "backend",
        name: "Développement Backend",
        stack: ["Node.js", "Express"]
    },
    {
        id: "database",
        name: "Base de Données",
        stack: ["MongoDB", "PostgreSQL"]
    },
    {
        id: "devops",
        name: "DevOps",
        stack: ["Docker", "CI/CD"]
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