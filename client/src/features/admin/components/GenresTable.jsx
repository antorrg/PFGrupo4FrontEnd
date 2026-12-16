import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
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
import { TrashIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import Modal from "../../../shared/components/Modal";
import confirmDelete from "../../../shared/utils/confirmDelete";
import { getGenres } from "../../../app/store/actions";
import GenreForm from "./GenreForm";

const columns = [{ name: "GÉNERO" }, { name: "ACCIONES" }];

const GenresTable = () => {
  const dispatch = useDispatch();
  const genres = useSelector((state) => state.genres);

  const handlerDelete = async (id, genre) => {
    const deleted = await confirmDelete(id, genre.name, "genres");
    if (deleted) dispatch(getGenres());
  };

  useEffect(() => {
    dispatch(getGenres());
  }, [dispatch]);

  return (
    <Table
      aria-label="genre admin table"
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
        {genres.map((genre) => (
          <TableRow key={genre.id}>
            <TableCell>
              <User name={genre.name} />
            </TableCell>
            <TableCell>
              <div className="relative flex items-center gap-2">
                <Tooltip content="Editar">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Modal
                      textButton="Editar Género"
                      title="Actualizar Género"
                      body={({ onClose }) => <GenreForm props={genre} onClose={onClose} />}
                      openButton={<PencilSquareIcon className="text-black w-4" />}
                    />
                  </span>
                </Tooltip>
                <Tooltip color="danger" content="Eliminar">
                  <span
                    className="text-lg text-danger cursor-pointer active:opacity-50"
                    onClick={() => handlerDelete(genre.id, genre)}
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

export default GenresTable;
