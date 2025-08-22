import React, { useContext } from "react";

import ThemeProviderContext from "../ThemeProviderContext";
import useFetchProducts from "../hooks/useFetchProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const { data, isLoading, error, search, setSearch } = useFetchProducts();
  const { theme } = useContext(ThemeProviderContext);

  const gridLayoutClasses = {
    dark: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-2",
    colorful:
      "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6",
    minimalist: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4",
  };

  const textinputClasses = {
    dark: "border-background text-background rounded-lg border",
    colorful:
      "border-background text-background rounded-lg focus:ring-2 focus:ring-primary border",
    minimalist: "border-black text-black rounded-md border", // 👈 changed for minimalist
  };
  return (
    <div className="h-screen flex flex-col p-4">
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by Title or Category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`mb-4 w-1.5 md:w-1/2 px-4 py-2 font-display focus:outline-none ${
          textinputClasses[theme] || textinputClasses.colorful
        }`}
      />

      {isLoading && <p>Loading....</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Scrollable Grid */}
      <div className="flex-1 overflow-y-auto">
        <div
          className={`grid ${
            gridLayoutClasses[theme] || gridLayoutClasses.minimalist
          }`}
        >
          {data &&
            data.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
        </div>
      </div>
    </div>
  );
}
