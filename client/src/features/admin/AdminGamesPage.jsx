import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Spinner } from "@nextui-org/react";
import { getAdminGames } from "../../app/store/actions";
import Pagination from "../../shared/components/Pagination";
import GamesFilters from "../games/components/GamesFilters";
import GamesTable from "./components/GamesTable";

const AdminGamesPage = () => {
  const dispatch = useDispatch();
  const adminGames = useSelector((state) => state.adminGames);

  const [filters, setFilters] = useState({
    page: 0,
    platforms: "",
    genres: "",
    minPrice: -1,
    maxPrice: -1,
    name: "",
  });

  useEffect(() => {
    dispatch(getAdminGames(filters));
  }, [filters, dispatch]);

  return (
    <div className="mt-4 flex items-start justify-center gap-8 w-[80%]">
      <div className="p-4 w-[220px] h-auto bg-[#5825cc] hidden sm:flex">
        <GamesFilters onApplyFilters={setFilters} />
      </div>
      <div className="flex-1 h-auto">
        {adminGames.videogames ? (
          <>
            <GamesTable videogames={adminGames.videogames} filters={filters} />
            <Pagination
              PaginationData={adminGames.PaginationData}
              onPageChange={(pageNumber) => setFilters((prev) => ({ ...prev, page: pageNumber }))}
            />
          </>
        ) : (
          <div className="w-full h-[250px] flex items-center justify-center">
            <Spinner color="secondary" size="lg" />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminGamesPage;
