import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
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
  Link,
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
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { cart } = useContext(CartContext);

  return (
    <Navbar
      position="static"
      height="5rem"
      maxWidth="2xl"
      classNames={{
        base: "px-5 sm:px-20",
        wrapper: "p-0",
      }}
      onMenuOpenChange={setIsMenuOpen}
      className="dark:bg-primary"
    >
      <NavbarMenuToggle
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="sm:hidden"
      />
      <NavbarBrand className="justify-start">
        <Link href="/" className="cursor-pointer">
          <img src={logo} alt="logo" className="h-[60px] w-auto" />
        </Link>
      </NavbarBrand>
      <NavbarContent justify="end" className="gap-10">
        <NavbarContent justify="end" className="hidden sm:flex gap-10">
          {navItems.map((item) =>
            item.element === "Carrito" ? (
              <NavbarItem key={item.element}>
                {cart.length > 0 ? (
                  <Link href={item.to} className="flex relative">
                    <item.icon className="w-7 hover:text-accent dark:text-secondary dark:hover:text-orange-400" />
                    <p className="absolute -top-1 -right-3 bg-red-300 rounded-full w-5 h-5 flex items-center justify-center text-[12px] font-semibold">
                      {cart.reduce((sum, entry) => sum + entry.quantity, 0)}
                    </p>
                  </Link>
                ) : (
                  <PopoverCart
                    icon={
                      <item.icon className="w-7 hover:text-accent dark:text-secondary dark:hover:text-orange-400 cursor-pointer" />
                    }
                  />
                )}
              </NavbarItem>
            ) : (
              <NavbarItem key={item.element}>
                <Link href={item.to} className="flex">
                  <item.icon className="w-7 hover:text-accent dark:text-secondary dark:hover:text-orange-400" />
                </Link>
              </NavbarItem>
            )
          )}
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

      <NavbarMenu className="mr-4">
        {navItems.map((item) => (
          <NavbarMenuItem key={`${item.element}-menu`}>
            <Link className="w-full dark:text-white" href={item.to} size="lg">
              <item.icon className="w-5 mr-2" /> {item.element}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}
