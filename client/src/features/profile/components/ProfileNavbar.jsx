import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Navbar,
  NavbarContent,
  NavbarItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@nextui-org/react";
import {
  ListBulletIcon,
  UsersIcon,
  CurrencyDollarIcon,
  Cog6ToothIcon,
  BuildingStorefrontIcon,
  PlusIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../auth/context/AuthContext";

const navigation = [
  { name: "Configuración", to: "/perfil", access: "all", icon: Cog6ToothIcon },
  { name: "Pedidos", to: "/perfil/orders", access: "all", icon: CurrencyDollarIcon },
  { name: "Calificar", to: "/perfil/qualification", access: "all", icon: SparklesIcon },
  { name: "Lista de Juegos", to: "/perfil/games", access: "admin", icon: BuildingStorefrontIcon },
  { name: "Lista de Géneros", to: "/perfil/genres", access: "admin", icon: ListBulletIcon },
  { name: "Lista de Plataformas", to: "/perfil/platforms", access: "admin", icon: ListBulletIcon },
  { name: "Lista de Usuarios", to: "/perfil/users", access: "admin", icon: UsersIcon },
  { name: "Ingresar Juego", to: "/perfil/create", access: "admin", icon: PlusIcon },
];

const ProfileNavbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <Navbar
      className="hidden sm:flex bg-[#0B0120]"
      classNames={{
        base: "hidden sm:flex bg-[#0B0120] px-10",
        wrapper: "max-w-[1536px] p-0",
      }}
    >
      <NavbarContent className="flex gap-5" justify="center">
        {isAuthenticated &&
          navigation
            .filter((item) => item.access === "all")
            .map((navItem) => (
              <NavbarItem key={navItem.name}>
                <RouterLink to={navItem.to} className="flex items-center">
                  <navItem.icon className="w-6 h-6 text-accent" />
                  <p className="text-white ml-2">{navItem.name}</p>
                </RouterLink>
              </NavbarItem>
            ))}
      </NavbarContent>
      <NavbarContent justify="center">
        {isAdmin && (
          <Dropdown>
            <DropdownTrigger>
              <Button variant="bordered" color="success">
                Administrador
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Admin Actions">
              {navigation
                .filter((item) => item.access === "admin")
                .map((navItem) => (
                  <DropdownItem
                    key={navItem.name}
                    startContent={<navItem.icon className="w-5 h-5" />}
                    onPress={() => navigate(navItem.to)}
                  >
                    <span className="text-white">{navItem.name}</span>
                  </DropdownItem>
                ))}
            </DropdownMenu>
          </Dropdown>
        )}
      </NavbarContent>
    </Navbar>
  );
};

export default ProfileNavbar;
