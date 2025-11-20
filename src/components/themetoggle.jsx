import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (enabled) root.classList.add("theme-dark");
    else root.classList.remove("theme-dark");

    try {
      localStorage.setItem("theme", enabled ? "dark" : "");
    } catch {}
  }, [enabled]);

  return (
    <button
      onClick={() => setEnabled((s) => !s)}
      className={`flex items-center w-14 sm:w-16 md:w-20 h-7 sm:h-8 md:h-10 p-1 rounded-full transition-colors duration-300 focus:outline-none ${
        enabled ? "bg-gray-700" : "bg-gray-300"
      }`}
      aria-pressed={enabled}
      title="Toggle dark gray theme"
    >
      {/* Toggle Circle */}
      <div
        className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
          enabled ? "translate-x-[100%]" : "translate-x-0"
        }`}
      ></div>

      {/* Optional text label for screen readers */}
      <span className="sr-only">{enabled ? "Dark Mode On" : "Dark Mode Off"}</span>
    </button>
  );
};

export default ThemeToggle;