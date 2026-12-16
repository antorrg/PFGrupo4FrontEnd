import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import NotFoundPage from "../../shared/components/NotFoundPage";
import RouteErrorBoundary from "./RouteErrorBoundary";
import { publicRoutes } from "./public.routes";
import { clientRoutes } from "./client.routes";

export const appRoutes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        errorElement: <RouteErrorBoundary />,
        children: [
          ...publicRoutes,
          ...clientRoutes,
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
