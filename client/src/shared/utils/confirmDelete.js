import Swal from "sweetalert2";
import apiClient, { getErrorMessage } from "../api/apiClient";
import { showError, showInfo, showSuccess } from "./notifications";

const confirmDelete = async (id, itemName, deleteEndpoint) => {
  const userConfirmation = await Swal.fire({
    title: `¿Estás seguro de eliminar ${itemName}?`,
    text: "Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  });

  if (!userConfirmation.isConfirmed) {
    showInfo(`Se canceló la eliminación de ${itemName}`);
    return false;
  }

  try {
    const response = await apiClient.delete(`/${deleteEndpoint}/${id}`);
    if (response.status === 200) {
      showSuccess(`${itemName} eliminado`);
      return true;
    }
    showError(`Error al eliminar ${itemName}`);
    return false;
  } catch (error) {
    showError(getErrorMessage(error, `Error al eliminar ${itemName}`));
    return false;
  }
};

export default confirmDelete;
