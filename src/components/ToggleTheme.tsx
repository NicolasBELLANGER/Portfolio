import { useEffect, useState } from "react";
import "./ToggleTheme.scss";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem("theme") as Theme) ?? "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(t => (t === "light" ? "dark" : "light"))}
      aria-label={theme === "light" ? "Passer en thème sombre" : "Passer en thème clair"}
    >
      {theme === "light" ? "☾" : "☀"}
    </button>
  );
}