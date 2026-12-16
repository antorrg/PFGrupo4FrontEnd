import * as Yup from "yup";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { Button, Input } from "@nextui-org/react";
import { showSuccess, showError } from "../../../shared/utils/notifications";
import { uploadImage } from "../../../shared/utils/uploadImage";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { useAuth } from "../../auth/context/AuthContext";
import { updateProfile } from "../services/profileService";

const formSchema = Yup.object().shape({
  country: Yup.string(),
  given_name: Yup.string(),
  nickname: Yup.string(),
  picture: Yup.string(),
});

const UserEditForm = () => {
  const { user, refreshUser } = useAuth();
  if (!user) return null;

  const initialValues = {
    country: user.country ?? "",
    given_name: user.given_name ?? "",
    nickname: user.nickname ?? "",
    picture: user.picture ?? "",
  };

  const handleImageChange = async (event, setFieldValue) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file);
      setFieldValue("picture", url);
      showSuccess("Imagen cargada");
    } catch {
      showError("No fue posible cargar la imagen");
    }
  };

  const handleSubmit = async (values) => {
    try {
      await updateProfile(user.id, values);
      await refreshUser();
      showSuccess("Usuario actualizado correctamente");
    } catch (error) {
      showError(getErrorMessage(error, "No fue posible actualizar su usuario"));
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={formSchema}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue }) => (
        <Form className="flex flex-col sm:flex-row h-full">
          <div className="mr-4 w-full sm:w-[300px] p-4">
            <div className="h-[200px] w-[200px] mx-auto">
              <img
                className="w-full h-full object-contain rounded-2xl"
                src={values.picture}
                alt={values.nickname || values.given_name || user.email}
              />
            </div>
            <br />
            <div className="relative flex justify-center items-center">
              <input
                type="file"
                accept="image/png, image/jpeg, image/svg+xml"
                id="profile-image"
                name="image"
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                onChange={(event) => handleImageChange(event, setFieldValue)}
              />
              <label
                htmlFor="profile-image"
                className="cursor-pointer bg-blue-500 text-white p-2 rounded-md"
              >
                Seleccionar Imagen
              </label>
            </div>
            <ErrorMessage name="picture" component="div" className="text-sm text-red-600" />
          </div>

          <div className="flex-1 h-full flex flex-col gap-4">
            <Input
              isReadOnly
              type="email"
              labelPlacement="outside"
              label="Email"
              variant="faded"
              value={user.email}
            />
            <div>
              <label htmlFor="given_name" className="block text-sm font-medium text-gray-700">
                Nombre
              </label>
              <Field
                className="p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="given_name"
                type="text"
              />
              <ErrorMessage name="given_name" component="div" className="text-sm text-red-600" />
            </div>
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-gray-700">
                Apodo
              </label>
              <Field
                className="p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="nickname"
                type="text"
              />
              <ErrorMessage name="nickname" component="div" className="text-sm text-red-600" />
            </div>
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                País
              </label>
              <Field
                className="p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="country"
                type="text"
              />
              <ErrorMessage name="country" component="div" className="text-sm text-red-600" />
            </div>
            <div className="flex items-center justify-center">
              <Button type="submit" color="primary">
                Guardar
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UserEditForm;
