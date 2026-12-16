import { lazy } from "react";
import RequireRole from "./guards/RequireRole";

const AdminGamesPage = lazy(() => import("../../features/admin/AdminGamesPage"));
const AdminCreateGamePage = lazy(() => import("../../features/admin/AdminCreateGamePage"));
const AdminGenresPage = lazy(() => import("../../features/admin/AdminGenresPage"));
const AdminPlatformsPage = lazy(() => import("../../features/admin/AdminPlatformsPage"));
const AdminUsersPage = lazy(() => import("../../features/admin/AdminUsersPage"));

export const adminRoutes = [
  {
    element: <RequireRole allowedRoles={[0, 2]} />,
    children: [
      { path: "games", element: <AdminGamesPage /> },
      { path: "create", element: <AdminCreateGamePage /> },
      { path: "genres", element: <AdminGenresPage /> },
      { path: "platforms", element: <AdminPlatformsPage /> },
      { path: "users", element: <AdminUsersPage /> },
    ],
  },
];
