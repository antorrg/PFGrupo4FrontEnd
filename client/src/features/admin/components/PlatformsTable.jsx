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
import { getPlatforms } from "../../../app/store/actions";
import PlatformForm from "./PlatformForm";

const columns = [{ name: "PLATAFORMA" }, { name: "ACCIONES" }];

const PlatformsTable = () => {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);

  const handlerDelete = async (id, platform) => {
    const deleted = await confirmDelete(id, platform.name, "platforms");
    if (deleted) dispatch(getPlatforms());
  };

  useEffect(() => {
    dispatch(getPlatforms());
  }, [dispatch]);

  return (
    <Table
      aria-label="platform admin table"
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
        {platforms.map((platform) => (
          <TableRow key={platform.id}>
            <TableCell>
              <User name={platform.name} />
            </TableCell>
            <TableCell>
              <div className="relative flex items-center gap-2">
                <Tooltip content="Editar">
                  <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                    <Modal
                      textButton="Editar Plataforma"
                      title="Actualizar Plataforma"
                      body={({ onClose }) => <PlatformForm props={platform} onClose={onClose} />}
                      openButton={<PencilSquareIcon className="text-black w-4" />}
                    />
                  </span>
                </Tooltip>
                <Tooltip color="danger" content="Eliminar">
                  <span
                    className="text-lg text-danger cursor-pointer active:opacity-50"
                    onClick={() => handlerDelete(platform.id, platform)}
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

export default PlatformsTable;
