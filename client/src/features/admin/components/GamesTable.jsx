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
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Modal from "../../../shared/components/Modal";
import { showSuccess, showError, showInfo } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { getAdminGames } from "../../../app/store/actions";
import { deleteGame } from "../services/adminService";
import GameForm from "./GameForm";

const columns = [
  { name: "GAME" },
  { name: "CANTIDAD" },
  { name: "PRICE" },
  { name: "ACCIONES" },
];

const GamesTable = ({ videogames = [], filters }) => {
  const dispatch = useDispatch();

  const handlerDelete = async (id, game) => {
    const userConfirmation = await Swal.fire({
      title: `¿Estás seguro de eliminar ${game.name}?`,
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!userConfirmation.isConfirmed) {
      showInfo(`Se canceló la eliminación de ${game.name}`);
      return;
    }

    try {
      await deleteGame(id);
      showSuccess(`${game.name} eliminado`);
      dispatch(getAdminGames(filters));
    } catch (error) {
      showError(getErrorMessage(error, `Error al eliminar ${game.name}`));
    }
  };

  return (
    <Table
      aria-label="games admin table"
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
      <TableBody emptyContent="Nada para mostrar.">
        {videogames.map((game) => (
          <TableRow key={game.id}>
            <TableCell>
              <User
                avatarProps={{ radius: "lg", src: game.image }}
                description={game.name}
                name={game.name}
              />
            </TableCell>
            <TableCell>{game.physicalGame ? game.stock : "Digital"}</TableCell>
            <TableCell>${game.price}</TableCell>
            <TableCell>
              <div className="relative flex items-center gap-2">
                <Tooltip content="Editar">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Modal
                      textButton="Editar Juego"
                      title="Actualizar Juego"
                      body={({ onClose }) => (
                        <GameForm props={game} filters={filters} onClose={onClose} />
                      )}
                      openButton={<PencilSquareIcon className="text-black w-4" />}
                    />
                  </span>
                </Tooltip>
                <Tooltip content="Detalle">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Link to={`/detail/${game.id}`}>
                      <EyeIcon className="text-black w-4" />
                    </Link>
                  </span>
                </Tooltip>
                <Tooltip color="danger" content="Eliminar">
                  <span
                    className="text-lg text-danger cursor-pointer active:opacity-50"
                    onClick={() => handlerDelete(game.id, game)}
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

export default GamesTable;
