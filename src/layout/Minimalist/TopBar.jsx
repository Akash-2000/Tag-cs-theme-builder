import React from "react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const Topbar = () => {
    const [theme, setTheme] = useState("minimalist");
  return (
     <header className="bg-background h-12 flex items-center justify-between px-4 shadow-md">
      <h1 className="text-xl font-display text-foreground">
        Custom Themed Topbar
      </h1>

      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="border rounded-md px-2 py-1 bg-background text-foreground"
      >
        <option value="dark">Dark</option>
        <option value="colorful">Colorful</option>
        <option value="minimalist">Minimalist</option>
      </select>
    </header>
  );
};

const Sidebar = () => {
  return (
    <aside
      className="w-40 h-screen p-6 pt-20 bg-background"
    >
      <nav>
        <ul className="space-y-4">
          <li className="cursor-pointer font-display text-foreground">Dashboard</li>
          <li className="cursor-pointer font-display text-foreground">Profile</li>
          <li className="cursor-pointer font-display text-foreground">About</li>
        </ul>
      </nav>
    </aside>
  );
};

const Layout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        <Topbar />
        {/* Your page content */}
        <Outlet/>
      </main>
    </div>
  );
};

export default Layout;
