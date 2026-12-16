import { useState } from "react";
import * as Yup from "yup";
import YupPassword from "yup-password";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { Button } from "@nextui-org/react";
import Swal from "sweetalert2";
import { showSuccess, showError, showInfo } from "../../../shared/utils/notifications";
import { EyeFilledIcon, EyeSlashFilledIcon } from "../../../shared/components/icons/EyeIcons";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { useAuth } from "../../auth/context/AuthContext";
import { loginWithPassword } from "../../auth/services/authService";
import { updateProfile } from "../services/profileService";

YupPassword(Yup);

const passwordField = () =>
  Yup.string()
    .required("Campo Requerido")
    .min(
      8,
      "La contraseña debe contener 8 o más caracteres con al menos: una mayúscula, una minúscula, un número y un símbolo"
    )
    .minLowercase(1, "Debe contener al menos 1 letra minúscula")
    .minUppercase(1, "Debe contener al menos 1 letra mayúscula")
    .minNumbers(1, "Debe contener al menos 1 número")
    .minSymbols(1, "Debe contener al menos 1 carácter especial");

const verifySchema = Yup.object().shape({
  password: passwordField(),
});

const changeSchema = Yup.object().shape({
  passwordNew: passwordField(),
  passwordNewRepeat: Yup.string()
    .oneOf([Yup.ref("passwordNew"), null], "Las contraseñas no coinciden")
    .required("Campo Requerido"),
});

const PasswordEditForm = () => {
  const { user, logout } = useAuth();
  const isAuth0Account = Boolean(user?.sub);

  const [viewPassword, setViewPassword] = useState(false);
  const [validated, setValidated] = useState(isAuth0Account);

  if (!user) return null;

  const initialValues = {
    password: "",
    passwordNew: "",
    passwordNewRepeat: "",
  };

  const validateCurrentPassword = async (values) => {
    try {
      await loginWithPassword({ email: user.email, password: values.password });
      setValidated(true);
      showSuccess("Validación exitosa");
    } catch {
      showError("Contraseña incorrecta");
    }
  };

  const editPassword = async (values) => {
    const userConfirmation = await Swal.fire({
      title: "¿Estás seguro de cambiar la contraseña?",
      text: "Esta acción cerrará tu sesión actual.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, cambiar",
      cancelButtonText: "Cancelar",
    });

    if (!userConfirmation.isConfirmed) {
      showInfo("Se canceló el cambio de contraseña");
      return;
    }

    try {
      await updateProfile(user.id, { password: values.passwordNew });
      showSuccess("Su contraseña se cambió exitosamente");
      await logout();
    } catch (error) {
      showError(getErrorMessage(error, "No fue posible cambiar la contraseña"));
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validated ? changeSchema : verifySchema}
      onSubmit={async (values) => {
        if (validated) {
          await editPassword(values);
        } else {
          await validateCurrentPassword(values);
        }
      }}
    >
      {() => (
        <Form>
          <br />
          <hr />
          <div className="sm:border dark:border-none sm:dark:bg-[#0B0120] max-w-[42rem] lg:max-w-[50rem] w-full sm:my-8 rounded-3xl">
            <header className="dark:text-white mx-auto w-fit my-8">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-secondary">
                {isAuth0Account ? "Crear contraseña" : "Cambiar contraseña"}
              </h1>
            </header>
          </div>

          {!validated && (
            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña actual
              </label>
              <div className="flex items-center relative">
                <Field
                  className="mt-1 p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  name="password"
                  placeholder="Obligatorio"
                  type={!viewPassword ? "password" : "text"}
                />
                <button
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 focus:outline-none"
                  type="button"
                  onClick={() => setViewPassword((v) => !v)}
                >
                  {viewPassword ? (
                    <EyeSlashFilledIcon className="text-2xl text-default-400" />
                  ) : (
                    <EyeFilledIcon className="text-2xl text-default-400" />
                  )}
                </button>
              </div>
              <ErrorMessage name="password" component="div" className="mt-1 text-sm text-red-600" />
            </div>
          )}

          {validated && (
            <div>
              <div className="mb-4">
                <label htmlFor="passwordNew" className="block text-sm font-medium text-gray-700">
                  Ingrese su nueva contraseña
                </label>
                <div className="flex items-center relative">
                  <Field
                    className="mt-1 p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    name="passwordNew"
                    placeholder="Obligatorio"
                    type={!viewPassword ? "password" : "text"}
                  />
                  <button
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 focus:outline-none"
                    type="button"
                    onClick={() => setViewPassword((v) => !v)}
                  >
                    {viewPassword ? (
                      <EyeSlashFilledIcon className="text-2xl text-default-400" />
                    ) : (
                      <EyeFilledIcon className="text-2xl text-default-400" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="passwordNew"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="passwordNewRepeat"
                  className="block text-sm font-medium text-gray-700"
                >
                  Repita su contraseña
                </label>
                <div className="flex items-center relative">
                  <Field
                    className="mt-1 p-2 block w-full border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    name="passwordNewRepeat"
                    placeholder="Obligatorio"
                    type={!viewPassword ? "password" : "text"}
                  />
                  <button
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 focus:outline-none"
                    type="button"
                    onClick={() => setViewPassword((v) => !v)}
                  >
                    {viewPassword ? (
                      <EyeSlashFilledIcon className="text-2xl text-default-400" />
                    ) : (
                      <EyeFilledIcon className="text-2xl text-default-400" />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  name="passwordNewRepeat"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-center">
            <Button type="submit" color="primary">
              {validated ? "Actualizar contraseña" : "Verificar contraseña"}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default PasswordEditForm;
