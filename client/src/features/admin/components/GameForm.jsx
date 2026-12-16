import { useEffect } from "react";
import * as Yup from "yup";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import Swal from "sweetalert2";
import { Button } from "@nextui-org/react";
import { useNavigate } from "react-router-dom";
import { getAdminGames, getGenres, getPlatforms } from "../../../app/store/actions";
import { showSuccess } from "../../../shared/utils/notifications";
import { uploadImage } from "../../../shared/utils/uploadImage";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { createGame, updateGame } from "../services/adminService";

const GameForm = ({ props, onClose, filters }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);
  const genres = useSelector((state) => state.genres);
  const adminGames = useSelector((state) => state.adminGames);

  let nameGames = adminGames.nombres || [];
  if (props) {
    nameGames = nameGames.filter((name) => name !== props.name);
  }

  useEffect(() => {
    dispatch(getPlatforms());
    dispatch(getGenres());
    if (!adminGames.nombres) {
      dispatch(getAdminGames());
    }
  }, [dispatch, adminGames.nombres]);

  const platformsOptions = platforms.map((platform) => ({
    value: platform.name,
    label: platform.name,
    id: platform.id,
  }));
  const genresOptions = genres.map((genre) => ({
    value: genre.name,
    label: genre.name,
    id: genre.id,
  }));

  const platformsDefault = props
    ? (props.Platforms || [])
        .map((name) => platformsOptions.find((obj) => obj.value.trim() === name.trim()))
        .filter(Boolean)
    : [];

  const genresDefault = props
    ? (props.Genres || [])
        .map((name) => genresOptions.find((obj) => obj.value.trim() === name.trim()))
        .filter(Boolean)
    : [];

  const valuesEdit = props
    ? {
        name: props.name ?? "",
        description: props.description ?? "",
        image: props.image ?? "",
        platforms: platformsDefault.map((option) => option.id),
        released: props.released ?? "",
        price: props.price ?? "",
        genres: genresDefault.map((option) => option.id),
        physicalGame: Boolean(props.physicalGame),
        enable: props.enable ?? true,
        stock: props.stock ?? 0,
      }
    : null;

  const initialValues = {
    name: "",
    description: "",
    image: "",
    platforms: [],
    released: "",
    price: "",
    genres: [],
    physicalGame: false,
    stock: 0,
  };

  const formSchema = Yup.object().shape({
    name: Yup.string()
      .required("Campo Requerido")
      .test("Nombre Repetido", "Este nombre ya está siendo utilizado", (value) => {
        return !nameGames.includes(value);
      })
      .min(5, "Mínimo 5 caracteres"),
    image: Yup.string().required("La imagen es obligatoria"),
    platforms: Yup.array().min(1, "Selecciona al menos una plataforma").required("Campo Requerido"),
    released: Yup.string()
      .matches(/^\d{4}-\d{2}-\d{2}$/, "Ingresa una fecha válida en formato AAAA-MM-DD")
      .required("Este campo es requerido"),
    price: Yup.number()
      .min(0, "El precio no puede ser negativo")
      .test({
        name: "valid-number",
        message: "Formato inválido Ej: 11111.11",
        test: (value) => /^[1-9]\d{0,4}(\.\d{0,2})?$/.test(String(value)),
      })
      .required("Campo Requerido"),
    genres: Yup.array().min(1, "Selecciona al menos un género").required("Campo Requerido"),
    physicalGame: Yup.bool(),
    stock: Yup.number().min(0, "El stock no puede ser negativo"),
    description: Yup.string().min(5, "Mínimo 5 caracteres"),
  });

  const handleImageChange = async (event, setFieldValue) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImage(file);
      showSuccess("Imagen cargada con éxito");
      setFieldValue("image", url);
    } catch (error) {
      Swal.fire({
        position: "center",
        icon: "error",
        title: getErrorMessage(error, "No se pudo subir la imagen"),
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  const handleCreate = async (values) => {
    try {
      await createGame(values);
      showSuccess("Videojuego creado con éxito");
      return true;
    } catch (error) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: getErrorMessage(error),
        showConfirmButton: false,
        timer: 1500,
      });
      return false;
    }
  };

  const handleEdit = async (values) => {
    try {
      const payload = values.physicalGame ? values : { ...values, stock: 0 };
      await updateGame(props.id, payload);
      dispatch(getAdminGames(filters || { page: 0, size: 18 }));
      showSuccess("El videojuego se ha actualizado");
      if (onClose) onClose();
    } catch (error) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: getErrorMessage(error),
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={valuesEdit || initialValues}
      validationSchema={formSchema}
      onSubmit={async (values, { resetForm }) => {
        if (!props) {
          const ok = await handleCreate(values);
          if (ok) {
            resetForm();
            navigate("/perfil/games");
          }
        } else {
          await handleEdit(values);
        }
      }}
    >
      {({ values, setFieldValue }) => (
        <div className="w-full">
          <Form encType="multipart/form-data" className="mx-auto p-6 rounded-md">
            {!props && (
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-white"
                >
                  Nombre
                </label>
                <Field
                  className="mt-1 p-2 block w-full border dark:border-none rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  name="name"
                  type="text"
                />
                <ErrorMessage name="name" component="div" className="mt-1 text-sm text-red-600" />
              </div>
            )}

            <div className="mb-4">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 dark:text-white"
              >
                Descripción
              </label>
              <Field
                className="mt-1 p-2 block w-full border dark:border-none rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="description"
                type="text"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="mt-1 text-sm text-red-600"
              />
            </div>

            <div className="mb-4">
              <div className="relative">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml"
                  id="game-image"
                  name="image"
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  onChange={(event) => handleImageChange(event, setFieldValue)}
                />
                <label
                  htmlFor="game-image"
                  className="cursor-pointer bg-blue-500 text-white p-2 rounded-md inline-block"
                >
                  Seleccionar Imagen
                </label>
              </div>
              {values.image && (
                <div className="mt-3">
                  <img className="rounded-xl max-h-48 object-cover" src={values.image} alt="" />
                </div>
              )}
              <ErrorMessage name="image" component="div" className="mt-1 text-sm text-red-600" />
            </div>

            <div className="mb-4">
              <label
                htmlFor="platforms"
                className="block text-sm font-medium text-gray-700 dark:text-white"
              >
                Plataformas
              </label>
              <Select
                defaultValue={platformsDefault}
                id="platforms"
                className="form-control text-black"
                name="platforms"
                options={platformsOptions}
                isMulti
                onChange={(selectedOptions) => {
                  const selectedValues = (selectedOptions || []).map((option) => option.id);
                  setFieldValue("platforms", selectedValues);
                }}
              />
              <ErrorMessage
                name="platforms"
                component="div"
                className="mt-1 text-sm text-red-600"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="released"
                className="block text-sm font-medium text-gray-700 dark:text-white"
              >
                Fecha de Lanzamiento
              </label>
              <Field
                className="mt-1 p-2 block w-full border dark:border-none rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="released"
                placeholder="AAAA-MM-DD"
                type="date"
                onChange={(e) => {
                  const value = e.target.value;
                  if (value) {
                    const dateObject = new Date(`${value}T00:00:00Z`);
                    const year = dateObject.getUTCFullYear();
                    const month = String(dateObject.getUTCMonth() + 1).padStart(2, "0");
                    const day = String(dateObject.getUTCDate()).padStart(2, "0");
                    setFieldValue("released", `${year}-${month}-${day}`);
                  } else {
                    setFieldValue("released", "");
                  }
                }}
              />
              <ErrorMessage name="released" component="div" className="mt-1 text-sm text-red-600" />
            </div>

            <div className="mb-4">
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 dark:text-white"
              >
                Precio
              </label>
              <Field
                className="mt-1 p-2 block w-full border dark:border-none rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                name="price"
                min="1"
                placeholder="11111.11"
                type="text"
              />
              <ErrorMessage name="price" component="div" className="mt-1 text-sm text-red-600" />
            </div>

            <div className="mb-4">
              <label
                htmlFor="genres"
                className="block text-sm font-medium text-gray-700 dark:text-white"
              >
                Géneros
              </label>
              <Select
                defaultValue={genresDefault}
                id="genres"
                className="form-control text-black"
                name="genres"
                options={genresOptions}
                isMulti
                onChange={(selectedOptions) => {
                  const selectedValues = (selectedOptions || []).map((option) => option.id);
                  setFieldValue("genres", selectedValues);
                }}
              />
              <ErrorMessage name="genres" component="div" className="mt-1 text-sm text-red-600" />
            </div>

            <div className="mb-4">
              <label className="flex items-center">
                <Field type="checkbox" name="physicalGame" />
                <span className="ml-2">¿Juego Físico?</span>
              </label>
              <ErrorMessage
                name="physicalGame"
                component="div"
                className="mt-1 text-sm text-red-600"
              />
            </div>

            {values.physicalGame && (
              <div className="mb-4">
                <label
                  htmlFor="stock"
                  className="block text-sm font-medium text-gray-700 dark:text-white"
                >
                  Stock
                </label>
                <Field
                  className="mt-1 p-2 block w-full border dark:border-none rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  name="stock"
                  value={values.stock}
                  type="number"
                />
                <ErrorMessage name="stock" component="div" className="mt-1 text-sm text-red-600" />
              </div>
            )}

            <Button type="submit" color="primary">
              {props ? "Editar Juego" : "Crear Juego"}
            </Button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default GameForm;
