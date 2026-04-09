import { useState, useEffect } from "react";
import { Palette } from "lucide-react";

const themes = [
  { name: "default", color: "#050816" },
  { name: "ocean", color: "#001f3f" },
  { name: "forest", color: "#013220" },
  { name: "sunset", color: "#3b0918" },
  { name: "crimson", color: "#2b0000" },
  { name: "midnight", color: "#0a0a2a" },
];

const ThemeSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("default");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "default";
    setCurrentTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const changeTheme = (themeName: string) => {
    setCurrentTheme(themeName);
    localStorage.setItem("theme", themeName);
    document.documentElement.setAttribute("data-theme", themeName);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-tertiary border-2 border-accent flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
        title="Change Theme"
      >
        <Palette size={24} />
      </button>

      {isOpen && (
        <div className="absolute bottom-16 left-0 bg-tertiary p-3 rounded-2xl shadow-xl flex flex-col gap-3 border border-secondary/20">
          {themes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => changeTheme(theme.name)}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                currentTheme === theme.name ? "border-white" : "border-transparent"
              }`}
              style={{ backgroundColor: theme.color }}
              title={theme.name}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
