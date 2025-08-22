import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const useFetchProducts = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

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
      toast.err(err.message || "Something went wrong")
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { isLoading, data, error };
};

export default useFetchProducts;
