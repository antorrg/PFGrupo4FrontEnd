import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { Button } from "@nextui-org/react";
import { getGenres } from "../../../app/store/actions";
import { showError, showSuccess } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { createGenre, updateGenre } from "../services/adminService";

const GenreForm = ({ props, onClose }) => {
  const dispatch = useDispatch();
  const genres = useSelector((state) => state.genres).map((g) => g.name);

  useEffect(() => {
    dispatch(getGenres());
  }, [dispatch]);

  const formSchema = Yup.object().shape({
    name: Yup.string()
      .required("Campo obligatorio")
      .min(2, "Mínimo dos caracteres")
      .test("Género repetido", "El género ya existe", (value) => {
        if (!value) return true;
        const upper = value.toUpperCase();
        return !genres.some((genre) => genre.toUpperCase() === upper);
      }),
  });

  const handleCreate = async (value) => {
    try {
      await createGenre(value);
      showSuccess(`Género ${value.name} agregado`);
      dispatch(getGenres());
    } catch (error) {
      showError(getErrorMessage(error));
    }
  };

  const handleUpdate = async (values) => {
    try {
      await updateGenre(props.id, values);
      dispatch(getGenres());
      showSuccess(`Género ${values.name} actualizado`);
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
              {props ? "Editar Género" : "Agregar Género"}
            </label>
            <div className="flex items-center gap-2 mt-2">
              <Field
                className={`p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                  errors.name ? "border-red-500" : ""
                }`}
                name="name"
                placeholder="Ingrese Género"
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

export default GenreForm;
