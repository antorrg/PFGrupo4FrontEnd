import { lazy } from "react";

const LandingPage = lazy(() => import("../../features/landing/LandingPage"));
const HomePage = lazy(() => import("../../features/games/HomePage"));
const GameDetailPage = lazy(() => import("../../features/games/GameDetailPage"));
const CartPage = lazy(() => import("../../features/cart/CartPage"));
const WishlistPage = lazy(() => import("../../features/games/WishlistPage"));

export const publicRoutes = [
  { index: true, element: <LandingPage /> },
  { path: "home", element: <HomePage /> },
  { path: "detail/:id", element: <GameDetailPage /> },
  { path: "carrito", element: <CartPage /> },
  { path: "wishlist", element: <WishlistPage /> },
];
