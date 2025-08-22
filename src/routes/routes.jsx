import About from "../pages/About.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Contact from "../pages/Contact.jsx";

const Routes = [
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
];

export default Routes;
