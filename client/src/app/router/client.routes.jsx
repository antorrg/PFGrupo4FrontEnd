import { lazy } from "react";
import RequireAuth from "./guards/RequireAuth";
import ProfileLayout from "../layouts/ProfileLayout";
import RouteErrorBoundary from "./RouteErrorBoundary";
import { adminRoutes } from "./admin.routes";

const SettingsPage = lazy(() => import("../../features/profile/SettingsPage"));
const OrdersPage = lazy(() => import("../../features/profile/OrdersPage"));
const QualificationPage = lazy(() => import("../../features/profile/QualificationPage"));
const CheckoutSuccessPage = lazy(() => import("../../features/checkout/CheckoutSuccessPage"));
const CheckoutPendingPage = lazy(() => import("../../features/checkout/CheckoutPendingPage"));
const CheckoutFailurePage = lazy(() => import("../../features/checkout/CheckoutFailurePage"));

export const clientRoutes = [
  {
    element: <RequireAuth />,
    children: [
      {
        path: "checkout",
        children: [
          { path: "Succesfull", element: <CheckoutSuccessPage /> },
          { path: "Pending", element: <CheckoutPendingPage /> },
          { path: "Failure", element: <CheckoutFailurePage /> },
        ],
      },
      {
        path: "perfil",
        element: <ProfileLayout />,
        children: [
          {
            errorElement: <RouteErrorBoundary />,
            children: [
              { index: true, element: <SettingsPage /> },
              { path: "orders", element: <OrdersPage /> },
              { path: "qualification", element: <QualificationPage /> },
              ...adminRoutes,
            ],
          },
        ],
      },
    ],
  },
];
