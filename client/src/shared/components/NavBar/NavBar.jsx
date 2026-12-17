import { useState, useContext, useEffect } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import {
  HeartIcon,
  HomeIcon,
  ShoppingCartIcon,
  UserIcon,
  CurrencyDollarIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  PlusIcon,
  SparklesIcon,
  ListBulletIcon,
  ArrowLeftOnRectangleIcon,
} from "@heroicons/react/24/outline";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  User,
  DropdownItem,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarMenuItem,
  DropdownSection,
} from "@nextui-org/react";
import DarkModeButton from "../DarkModeButton";
import Modal from "../Modal";
import PopoverCart from "./PopoverCart";
import logo from "./logo.png";
import { useAuth } from "../../../features/auth/context/AuthContext";
import LoginForm from "../../../features/auth/components/LoginForm";
import LogoutButton from "../../../features/auth/components/LogoutButton";
import { CartContext } from "../../../features/cart/context/CartContext";

const perfilItems = [
  { element: "Deseados", to: "/wishlist", access: "all", icon: HeartIcon },
  { element: "Pedidos", to: "/perfil/orders", access: "all", icon: CurrencyDollarIcon },
  { element: "Calificar", to: "/perfil/qualification", access: "all", icon: SparklesIcon },
  { element: "Configuración", to: "/perfil", access: "all", icon: UserIcon },
  { element: "Salir", to: "/", access: "all", icon: ArrowLeftOnRectangleIcon },
  { element: "Lista de Juegos", to: "/perfil/games", access: "admin", icon: BuildingStorefrontIcon },
  { element: "Lista de Géneros", to: "/perfil/genres", access: "admin", icon: ListBulletIcon },
  { element: "Lista de Plataformas", to: "/perfil/platforms", access: "admin", icon: ListBulletIcon },
  { element: "Lista de Usuarios", to: "/perfil/users", access: "admin", icon: UsersIcon },
  { element: "Ingresar Juego", to: "/perfil/create", access: "admin", icon: PlusIcon },
];

const navItems = [
  { element: "Home", icon: HomeIcon, to: "/home" },
  { element: "Deseados", icon: HeartIcon, to: "/wishlist" },
  { element: "Carrito", icon: ShoppingCartIcon, to: "/carrito" },
];

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { cart } = useContext(CartContext);

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  // Cierra el menú móvil automáticamente al cambiar de ruta (incluso botón Atrás)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleMobileNavigate = (to) => {
    setIsMenuOpen(false);
    navigate(to);
  };

  return (
    <Navbar
      position="static"
      height="5rem"
      maxWidth="2xl"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      classNames={{
        base: "px-5 sm:px-20",
        wrapper: "p-0",
      }}
      className="dark:bg-primary"
    >
      <NavbarMenuToggle
        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
        className="sm:hidden"
      />
      <NavbarBrand className="justify-start">
        <RouterLink
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="cursor-pointer"
        >
          <img src={logo} alt="logo" className="h-[60px] w-auto" />
        </RouterLink>
      </NavbarBrand>
      <NavbarContent justify="end" className="gap-10">
        <NavbarContent justify="end" className="hidden sm:flex gap-10">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return item.element === "Carrito" ? (
              <NavbarItem key={item.element} isActive={isActive}>
                {totalCartItems > 0 ? (
                  <RouterLink to={item.to} className="flex relative">
                    <item.icon
                      className={`w-7 transition-colors ${
                        isActive
                          ? "text-accent"
                          : "hover:text-accent dark:text-secondary dark:hover:text-orange-400"
                      }`}
                    />
                    <p className="absolute -top-1 -right-3 bg-accent text-white rounded-full w-5 h-5 flex items-center justify-center text-[11px] font-bold">
                      {totalCartItems}
                    </p>
                  </RouterLink>
                ) : (
                  <PopoverCart
                    icon={
                      <item.icon className="w-7 hover:text-accent dark:text-secondary dark:hover:text-orange-400 cursor-pointer" />
                    }
                  />
                )}
              </NavbarItem>
            ) : (
              <NavbarItem key={item.element} isActive={isActive}>
                <RouterLink to={item.to} className="flex">
                  <item.icon
                    className={`w-7 transition-colors ${
                      isActive
                        ? "text-accent"
                        : "hover:text-accent dark:text-secondary dark:hover:text-orange-400"
                    }`}
                  />
                </RouterLink>
              </NavbarItem>
            );
          })}
        </NavbarContent>

        {!isAuthenticated ? (
          <Modal
            textButton="Ingresar/Registrarse"
            title="Bienvenido, inicie sesión"
            body={({ onClose }) => <LoginForm onClose={onClose} />}
          />
        ) : (
          <Dropdown backdrop="blur">
            <DropdownTrigger>
              <User
                as="button"
                avatarProps={{
                  isBordered: true,
                  src: user.picture || undefined,
                }}
                className="transition-transform"
                name={user.given_name || user.email}
                description={user.nickname || ""}
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownSection aria-label="Dark Mode">
                <DropdownItem
                  key="dark-mode"
                  className="cursor-default"
                  isReadOnly
                  endContent={<DarkModeButton />}
                >
                  <p className="text-base text-primary dark:text-white">Tema</p>
                </DropdownItem>
              </DropdownSection>
              <DropdownSection aria-label="client role" className="border-t">
                {perfilItems
                  .filter((item) => item.access === "all")
                  .map((item) => (
                    <DropdownItem
                      key={item.element}
                      startContent={<item.icon className="w-5" />}
                      onPress={item.element !== "Salir" ? () => navigate(item.to) : undefined}
                    >
                      {item.element !== "Salir" ? (
                        <span className="dark:text-white">{item.element}</span>
                      ) : (
                        <LogoutButton />
                      )}
                    </DropdownItem>
                  ))}
              </DropdownSection>
              {isAdmin && (
                <DropdownSection
                  title="Admin zone"
                  className="border-t"
                  aria-label="role admin"
                >
                  {perfilItems
                    .filter((item) => item.access === "admin")
                    .map((item) => (
                      <DropdownItem
                        key={item.element}
                        startContent={<item.icon className="w-5" />}
                        onPress={() => navigate(item.to)}
                      >
                        <span className="dark:text-white">{item.element}</span>
                      </DropdownItem>
                    ))}
                </DropdownSection>
              )}
            </DropdownMenu>
          </Dropdown>
        )}
      </NavbarContent>

      <NavbarMenu className="pt-6 gap-2 bg-white/95 dark:bg-[#0B0120]/95 backdrop-blur-md">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavbarMenuItem key={`${item.element}-menu`} isActive={isActive}>
              <button
                type="button"
                onClick={() => handleMobileNavigate(item.to)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-lg font-medium transition-colors ${
                  isActive
                    ? "bg-secondary text-white"
                    : "text-primary dark:text-white hover:bg-secondary/10 dark:hover:bg-secondary/30"
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 ${isActive ? "text-accent" : ""}`} />
                  {item.element}
                </span>
                {item.element === "Carrito" && totalCartItems > 0 && (
                  <span className="bg-accent text-white text-xs font-bold rounded-full px-2.5 py-0.5">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </NavbarMenuItem>
          );
        })}

        <NavbarMenuItem className="mt-4 pt-4 border-t border-secondary/20">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-base font-medium text-primary dark:text-white">Tema</span>
            <DarkModeButton />
          </div>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
