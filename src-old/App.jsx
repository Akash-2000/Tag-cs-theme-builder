import { ThemeProvider } from "./ThemeProvider";
import { useRoutes } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes/routes.jsx";

const AppRoutes = () => {
  return useRoutes(Routes);
};

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
