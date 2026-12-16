import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { Button } from "@nextui-org/react";
import { getPlatforms } from "../../../app/store/actions";
import { showError, showSuccess } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { createPlatform, updatePlatform } from "../services/adminService";

const PlatformForm = ({ props, onClose }) => {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms).map((p) => p.name);

  useEffect(() => {
    dispatch(getPlatforms());
  }, [dispatch]);

  const formSchema = Yup.object().shape({
    name: Yup.string()
      .required("Campo obligatorio")
      .min(2, "Mínimo dos caracteres")
      .test("Plataforma repetida", "La plataforma ya existe", (value) => {
        if (!value) return true;
        const upper = value.toUpperCase();
        return !platforms.some((platform) => platform.toUpperCase() === upper);
      }),
  });

  const handleCreate = async (value) => {
    try {
      await createPlatform(value);
      showSuccess(`Plataforma ${value.name} agregada`);
      dispatch(getPlatforms());
    } catch (error) {
      showError(getErrorMessage(error));
    }
  };

  const handleUpdate = async (values) => {
    try {
      await updatePlatform(props.id, values);
      dispatch(getPlatforms());
      showSuccess(`Plataforma ${values.name} actualizada`);
      if (onClose) onClose();
    } catch (error) {
      showError(getErrorMessage(error));
    }
  };

  return (
    <Formik
      initialValues={props ? { name: props.name } : { name: "" }}
      validationSchema={formSchema}
      onSubmit={async (values, { resetForm }) => {
        if (!props) {
          await handleCreate(values);
          resetForm();
        } else {
          await handleUpdate(values);
        }
      }}
    >
      {({ errors }) => (
        <Form className="p-2">
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 dark:text-white"
            >
              {props ? "Editar Plataforma" : "Agregar Plataforma"}
            </label>
            <div className="flex items-center gap-2 mt-2">
              <Field
                className={`p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                  errors.name ? "border-red-500" : ""
                }`}
                name="name"
                placeholder="Ingrese Plataforma"
                type="text"
              />
              <Button type="submit" color="primary">
                {props ? "Editar" : "Agregar"}
              </Button>
            </div>
            <ErrorMessage name="name" component="div" className="mt-1 text-sm text-red-600" />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default PlatformForm;
