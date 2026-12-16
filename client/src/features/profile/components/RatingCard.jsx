import { useState } from "react";
import { Chip, Textarea, Button } from "@nextui-org/react";
import Swal from "sweetalert2";
import { showError } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";
import { submitUserRating } from "../services/profileService";
import Stars from "./Stars";

const RatingCard = ({
  name,
  image,
  description,
  Platforms = [],
  Genres = [],
  itemID,
  userID,
  handlerUpdateView,
}) => {
  const [rating, setRating] = useState(0);
  const [ratingErrors, setRatingErrors] = useState("");
  const [comment, setComment] = useState("");
  const [commentErrors, setCommentErrors] = useState("");

  const validateComment = (text) => {
    setComment(text);
    if (text.length < 10) {
      setCommentErrors("La descripción tiene que contar con al menos 10 caracteres.");
      return true;
    }
    if (text.length > 500) {
      setCommentErrors("La descripción tiene que contar con un máximo de 500 caracteres.");
      return true;
    }
    setCommentErrors("");
    return false;
  };

  const validateRating = () => {
    if (rating === 0) {
      setRatingErrors("Debes puntuar");
      return true;
    }
    return false;
  };

  const submitRatingAndCommentDB = async () => {
    try {
      await submitUserRating({ userID, itemID, comment, score: rating });
      handlerUpdateView();
      return true;
    } catch (error) {
      showError(getErrorMessage(error, "No se pudo guardar tu calificación"));
      return false;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const isCommentInvalid = validateComment(comment);
    const isRatingInvalid = validateRating();

    if (!isCommentInvalid && !isRatingInvalid) {
      Swal.fire({
        title: "¿Estás seguro?",
        text: "¡Se enviará tu calificación!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "¡Calificarlo!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          const ok = await submitRatingAndCommentDB();
          if (ok) {
            setRating(0);
            setComment("");
            Swal.fire({
              title: "¡Calificado!",
              text: "El juego ha sido calificado.",
              icon: "success",
            });
          }
        }
      });
    }
  };

  return (
    <li className="text-sm sm:border sm:rounded-lg dark:bg-secondary dark:border-none sm:text-base overflow-hidden">
      <div className="w-full p-4 dark:bg-[#0B0120] bg-secondary text-white">
        <div className="font-medium">
          <div className="sm:flex justify-between items-center">
            <h5 className="text-xl">{name}</h5>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="border-b sm:border-none border-primary flex items-center sm:items-start">
          <div className="w-20 h-20 sm:h-40 sm:w-40 flex flex-col">
            <img src={image} className="w-full h-full object-cover rounded-lg" alt={name} />
          </div>
          <div className="flex-1 ml-6">
            <div className="h-20 sm:h-40 overflow-auto">
              <p className="text-gray-500 dark:text-white hidden sm:flex">{description}</p>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <p className="ml-2 text-sm">Plataformas</p>
          <div className="flex flex-wrap gap-2">
            {Platforms.map((platform) => (
              <Chip key={platform} className="bg-accent">
                {platform}
              </Chip>
            ))}
          </div>
          <p className="ml-2 text-sm mt-2">Géneros</p>
          <div className="flex flex-wrap gap-2">
            {Genres.map((genre) => (
              <Chip key={genre} className="bg-accent">
                {genre}
              </Chip>
            ))}
          </div>
        </div>
        <form
          className="w-full my-4 border-t py-4 flex justify-evenly border-primary bg-[#0B0120] sm:rounded-lg"
          onSubmit={submit}
        >
          <Textarea
            isInvalid={Boolean(commentErrors)}
            variant="bordered"
            label="Comentario"
            onChange={(e) => validateComment(e.target.value)}
            value={comment}
            placeholder="Ingresa tu comentario acerca del juego"
            errorMessage={commentErrors}
            className="max-w-[40rem] text-white"
          />
          <div className="flex flex-col justify-evenly">
            <Stars
              setRating={setRating}
              rating={rating}
              ratingErrors={ratingErrors}
              setRatingErrors={setRatingErrors}
            />
            <Button type="submit">Calificar</Button>
          </div>
        </form>
      </div>
    </li>
  );
};

export default RatingCard;
