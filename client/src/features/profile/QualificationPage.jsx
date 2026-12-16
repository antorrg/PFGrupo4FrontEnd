import { useEffect, useState } from "react";
import { useAuth } from "../auth/context/AuthContext";
import { fetchPendingRatings } from "./services/profileService";
import { showError } from "../../shared/utils/notifications";
import { getErrorMessage } from "../../shared/api/apiClient";
import RatingCard from "./components/RatingCard";

const QualificationPage = () => {
  const { user } = useAuth();
  const [ratedPending, setRatedPending] = useState({});
  const [updateView, setUpdateView] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    const loadPending = async () => {
      try {
        const data = await fetchPendingRatings(user.id, 0, 100);
        if (active) setRatedPending(data);
      } catch (error) {
        if (active) showError(getErrorMessage(error, "No se pudieron cargar juegos pendientes"));
      }
    };
    loadPending();
    return () => {
      active = false;
    };
  }, [user?.id, updateView]);

  return (
    <>
      {ratedPending.ratedPendingItems && (
        <div className="w-full my-6">
          <div className="max-w-[42rem] mx-auto px-6 text-left lg:max-w-[56rem]">
            <h1 className="text-2xl md:text-3xl font-bold">Calificación</h1>
            <p className="mt-3 text-gray-500">
              Califica los videojuegos de tus pedidos aprobados.
            </p>
          </div>
          <div className="w-full mt-16">
            <div className="max-w-[42rem] mx-auto sm:px-4 flex flex-col gap-8 lg:max-w-[56rem]">
              <ul className="gap-8 flex flex-col">
                {ratedPending.ratedPendingItems.map((game) => (
                  <RatingCard
                    key={game.id}
                    name={game.name}
                    image={game.image}
                    description={game.description}
                    Platforms={game.Platforms}
                    Genres={game.Genres}
                    itemID={game.id}
                    userID={user.id}
                    handlerUpdateView={() => setUpdateView((v) => !v)}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QualificationPage;
