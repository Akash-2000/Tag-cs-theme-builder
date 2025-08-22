import { useState, useContext, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import ThemeProviderContext from "../ThemeProviderContext.js";

const Topbar = () => {
  const { theme, setTheme } = useContext(ThemeProviderContext);
  const navigate = useNavigate();
  return (
    <header className="bg-background h-20 flex items-center justify-between px-4 shadow-md border-b border-foreground/20 py-2">
      <h1 className="text-xl font-display text-foreground">👩‍💻 CT Topbar</h1>
      {theme === "minimalist" && (
        <ul className="flex gap-6 font-display text-foreground">
          <li
            className="cursor-pointer hover:text-primary transition-colors"
            onClick={() => navigate("/")}
          >
            Dashboard
          </li>
          <li
            className="cursor-pointer hover:text-primary transition-colors"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </li>
          <li
            className="cursor-pointer hover:text-primary transition-colors"
            onClick={() => navigate("/about")}
          >
            About
          </li>
        </ul>
      )}
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="border border-foreground/20 rounded-lg px-3 py-2 bg-background text-foreground font-display shadow-sm 
             focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary 
             hover:border-foreground/40 transition-colors cursor-pointer"
      >
        <option value="dark">🌙 Dark</option>
        <option value="colorful">🎨 Colorful</option>
        <option value="minimalist">✨ Minimalist</option>
      </select>
    </header>
  );
};

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { label: "Dashboard", path: "/" },
    { label: "Contact", path: "contact" },
    { label: "About", path: "about" },
  ];
  return (
    <aside className="w-40 h-screen p-6 pt-20 bg-background border-r border-foreground/20">
      <nav>
        <ul className="space-y-4">
          {menuItems.map((item) => (
            <li
              key={item.path}
              className="cursor-pointer font-display text-foreground"
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

const Layout = () => {
  const { theme, setTheme } = useContext(ThemeProviderContext);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (!theme) return;

    // Show loader whenever theme changes
    setShowLoader(true);

    // Hide loader after short delay (e.g., 800ms)
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [theme]);
  return (
    <div className="flex h-screen max-h-screen overflow-hidden">
      {showLoader && (
        <div className="absolute inset-0 z-50 flex items-center justify-center  backdrop-blur-md transition-opacity duration-300">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          {/* You can also show text */}
          <span className="ml-4 text-md font-display text-primary">
            Applying Theme...
          </span>
        </div>
      )}

      {theme != "minimalist" && <Sidebar />}
      <main className="flex-1">
        <Topbar />
        {/* Your page content */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
