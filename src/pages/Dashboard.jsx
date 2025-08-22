import Products from "../components/Products";
import useFetchProducts from "../hooks/useFetchProducts";

const Dashboard = () => {
  const { data, isLoading, error } = useFetchProducts();
  console.log(data, isLoading, error);
  return (
    <div>
      <Products />
    </div>
  );
};

export default Dashboard;
