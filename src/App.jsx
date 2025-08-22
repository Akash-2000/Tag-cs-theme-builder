import { useRoutes } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Routes from "./routes/routes.jsx";
import ThemeProvider from "./components/ThemeProvider.jsx";

const AppRoutes = () => {
  return useRoutes(Routes);
};

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastContainer />
        <AppRoutes />
      </ThemeProvider>
    </BrowserRouter>

  );
}

export default App;
