import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Spinner } from "@nextui-org/react";
import { getGames } from "../../app/store/actions";
import Pagination from "../../shared/components/Pagination";
import GameCards from "./components/GameCards";
import GamesFilters from "./components/GamesFilters";
import GamesSort from "./components/GamesSort";

const HomePage = () => {
  const dispatch = useDispatch();
  const games = useSelector((state) => state.games);
  const [filters, setFilters] = useState({
    page: 0,
    platforms: "",
    genres: "",
    minPrice: -1,
    maxPrice: -1,
    name: "",
  });

  useEffect(() => {
    dispatch(getGames(filters));
  }, [filters, dispatch]);

  return (
    <div className="mt-4 flex items-start justify-center gap-8 w-[80%] flex-1">
      <div className="w-[220px] h-auto bg-[#5825cc] hidden sm:flex">
        <GamesFilters onApplyFilters={setFilters} />
      </div>
      <div className="flex-1 h-auto">
        {games.videogames ? (
          <div className="flex flex-col">
            <GamesSort onApplyFilters={setFilters} filters={filters} />
            <GameCards videogames={games.videogames} />
            <Pagination
              PaginationData={games.PaginationData}
              onPageChange={(pageNumber) => setFilters((prev) => ({ ...prev, page: pageNumber }))}
            />
          </div>
        ) : (
          <div className="w-full h-[250px] flex items-center justify-center">
            <Spinner color="secondary" size="lg" />
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
