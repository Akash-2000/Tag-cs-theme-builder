import Products from "../components/Products";
import useFetchProducts from "../hooks/useFetchProducts";

const Dashboard = () => {
  const {data, isLoading, error} = useFetchProducts()
  console.log(data, isLoading, error)
  return (
    <div>
      <h1 className="font-display">Dashboard</h1>
      <Products/>
    </div>
  );
};

export default Dashboard;
