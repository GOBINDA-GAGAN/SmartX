
import { createBrowserRouter } from "react-router-dom";


//// DashboardLayout
import DashboardLayout from "../components/layouts/DashboardLayout"

// // Dashboard Pages
import Home from "../pages/Home";

// // Error Page
import NotFound from "../pages/NoteFound";
import FullstackRoadmap from "../pages/FullstackRoadmap";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "roadmaps/fullstack",
        element: <FullstackRoadmap />,
      },
    
    ],
  },

  // 404 Page
  {
    path: "*",
    element: <NotFound />,
  },
]);
