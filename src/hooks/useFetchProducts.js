import { useEffect, useState, useMemo } from "react";
import { toast } from "react-toastify";

const useFetchProducts = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Fetch products
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const products = await response.json();
      setData(products);
      setError(null);
    } catch (err) {
      setError(err.message || "Something went wrong");
      toast.error(err.message || "Something went wrong");
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search.toLowerCase());
    }, 300);

    return () => clearTimeout(handler);
  }, [search]);

  // Filter products
  const filteredData = useMemo(() => {
    if (!data) return [];
    if (!debouncedSearch) return data;

    return data.filter((product) => {
      const searchValue = debouncedSearch;
      return (
        product.id?.toString().includes(searchValue) ||
        product.title?.toLowerCase().includes(searchValue) ||
        product.category?.toLowerCase().includes(searchValue)
      );
    });
  }, [data, debouncedSearch]);

  return { isLoading, data: filteredData, error, search, setSearch };
};

export default useFetchProducts;
