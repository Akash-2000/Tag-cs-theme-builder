import About from "../pages/About.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Contact from "../pages/Contact.jsx";
import Layout from "../layout/Minimalist/TopBar.jsx";

const Routes = [
  {
    path: "/",
    element: <Layout />, // Layout wrapper
    children: [
      {
        index: true, // default child route
        element: <Dashboard />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
];

export default Routes;
