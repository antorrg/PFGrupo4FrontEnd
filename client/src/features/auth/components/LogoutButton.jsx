import { Link } from "@nextui-org/react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LogoutButton = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Link onClick={handleLogout} className="text-danger flex cursor-pointer" color="danger">
      Salir
    </Link>
  );
};

export default LogoutButton;
