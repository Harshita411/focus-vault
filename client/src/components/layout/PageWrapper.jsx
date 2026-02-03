import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const PageWrapper = ({ children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen w-full relative transition-colors duration-300 ${
        theme === "dark" ? "bg-[#000000] text-white" : "bg-white text-slate-900"
      }`}
    >
      {/* BACKGROUND LAYERS */}
      {theme === "dark" ? (
        // NEW: Dark Horizon Glow
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(125% 125% at 50% 10%, #1a2843 40%, #0e1117 100%)",
          }}
        />
      ) : (
        // Light Mode: Cool Blue Glow (Unchanged)
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: "#d4e5f5",
            backgroundImage: `
              radial-gradient(
                circle at top right,
                rgba(70, 130, 180, 0.5),
                transparent 70%
              )
            `,
            filter: "blur(80px)",
            backgroundRepeat: "no-repeat",
          }}
        />
      )}

      {/* THEME TOGGLE BUTTON (Floating Top Right) */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-2 rounded-full border border-current opacity-60 hover:opacity-100 transition-opacity"
        title="Toggle Theme"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* CONTENT LAYER (Above background) */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default PageWrapper;
