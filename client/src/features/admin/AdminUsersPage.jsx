import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  User,
  Tooltip,
} from "@nextui-org/react";
import { EyeIcon, TrashIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { getAllUsers } from "../../app/store/actions";
import Modal from "../../shared/components/Modal";
import { showSuccess, showError, showInfo } from "../../shared/utils/notifications";
import { getErrorMessage } from "../../shared/api/apiClient";
import { deleteUser } from "./services/adminService";
import AdminUserEditForm from "./components/AdminUserEditForm";
import UserDetailModal from "./components/UserDetailModal";

const columns = [
  { name: "USUARIO" },
  { name: "NOMBRE" },
  { name: "APODO" },
  { name: "ESTADO" },
  { name: "ROL" },
  { name: "ACCIONES" },
];

const getRoleLabel = (role) => {
  if (role === 2) return "Superadmin";
  if (role === 0) return "Administrador";
  return "Usuario";
};

const AdminUsersPage = () => {
  const dispatch = useDispatch();
  const allUsers = useSelector((state) => state.allUsers?.users || []);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const handlerDelete = async (id, user) => {
    const userConfirmation = await Swal.fire({
      title: `¿Estás seguro de eliminar ${user.email}?`,
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!userConfirmation.isConfirmed) {
      showInfo(`Se canceló la eliminación de ${user.email}`);
      return;
    }

    try {
      const data = await deleteUser(id);
      showSuccess(data?.message || `${user.email} eliminado`);
      dispatch(getAllUsers());
    } catch (error) {
      showError(getErrorMessage(error, `Error al eliminar ${user.email}`));
    }
  };

  return (
    <Table
      aria-label="users admin table"
      classNames={{
        table: "dark:bg-secondary min-h-[600px]",
        wrapper: "dark:bg-secondary",
        th: "dark:bg-[#0B0120]",
        emptyWrapper: "dark:text-white",
      }}
    >
      <TableHeader>
        {columns.map((column) => (
          <TableColumn key={column.name}>{column.name}</TableColumn>
        ))}
      </TableHeader>
      <TableBody emptyContent="Aún no hay usuarios registrados.">
        {allUsers.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <User
                avatarProps={{ radius: "lg", src: user.picture }}
                description={user.email}
                name={user.email}
              />
            </TableCell>
            <TableCell>{user.given_name || "-"}</TableCell>
            <TableCell>{user.nickname || "-"}</TableCell>
            <TableCell>{user.enable ? "Habilitado" : "Deshabilitado"}</TableCell>
            <TableCell>{getRoleLabel(user.role)}</TableCell>
            <TableCell>
              <div className="relative flex items-center gap-2">
                <Tooltip content="Editar">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Modal
                      textButton="Editar Perfil"
                      title={`Actualizar ${user.email}`}
                      body={({ onClose }) => <AdminUserEditForm user={user} onClose={onClose} />}
                      openButton={<PencilSquareIcon className="text-black w-4" />}
                    />
                  </span>
                </Tooltip>
                <Tooltip content="Detalle">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Modal
                      textButton="Detalle"
                      body={({ onClose }) => <UserDetailModal user={user} onClose={onClose} />}
                      openButton={<EyeIcon className="text-black w-4" />}
                    />
                  </span>
                </Tooltip>
                <Tooltip color="danger" content="Eliminar">
                  <span
                    className="text-lg text-danger cursor-pointer active:opacity-50"
                    onClick={() => handlerDelete(user.id, user)}
                  >
                    <TrashIcon className="text-black w-4" />
                  </span>
                </Tooltip>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default AdminUsersPage;
