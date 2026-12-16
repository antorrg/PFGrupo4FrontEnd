import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import { Button } from "@nextui-org/react";
import { useDispatch } from "react-redux";
import Select from "react-select";
import { showSuccess, showError } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { getAllUsers } from "../../../app/store/actions";
import { updateUserAsAdmin } from "../services/adminService";

const enableOptions = [
  { label: "Habilitado", value: true },
  { label: "Deshabilitado", value: false },
];

const roleOptions = [
  { label: "Usuario", value: 1 },
  { label: "Administrador", value: 0 },
];

const formSchema = Yup.object().shape({
  role: Yup.number().required("Campo Requerido"),
  enable: Yup.boolean().required("Campo Requerido"),
});

const AdminUserEditForm = ({ onClose, user }) => {
  const dispatch = useDispatch();
  const { country, given_name, nickname, picture, email, id, role, enable } = user;

  const enableDefault = enableOptions.find((obj) => obj.value === enable);
  const roleDefault = roleOptions.find((obj) => obj.value === role);

  const initialValues = {
    country: country ?? "",
    given_name: given_name ?? "",
    nickname: nickname ?? "",
    picture: picture ?? "",
    role,
    enable,
  };

  const handleSubmit = async (values) => {
    try {
      await updateUserAsAdmin(id, values);
      dispatch(getAllUsers());
      if (onClose) onClose();
      showSuccess(`${email} actualizado correctamente`);
    } catch (error) {
      showError(getErrorMessage(error, "No fue posible actualizar el usuario"));
    }
  };

  return (
    <Formik initialValues={initialValues} validationSchema={formSchema} onSubmit={handleSubmit}>
      {({ setFieldValue }) => (
        <Form className="flex h-full">
          <div className="mr-4 w-[300px] p-4">
            <div>
              <label htmlFor="enable" className="block text-sm font-medium text-gray-700">
                Estado
              </label>
              <Select
                defaultValue={enableDefault}
                id="enable"
                className="form-control text-black"
                name="enable"
                options={enableOptions}
                onChange={(selected) => setFieldValue("enable", selected.value)}
              />
              <ErrorMessage name="enable" component="div" className="text-sm text-red-600" />
            </div>
            <br />
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                Rol
              </label>
              <Select
                defaultValue={roleDefault}
                id="role"
                className="form-control text-black"
                name="role"
                options={roleOptions}
                onChange={(selected) => setFieldValue("role", selected.value)}
              />
              <ErrorMessage name="role" component="div" className="text-sm text-red-600" />
            </div>
            <br />
            <div className="flex items-center justify-center">
              <Button type="submit" color="primary">
                Editar
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AdminUserEditForm;
