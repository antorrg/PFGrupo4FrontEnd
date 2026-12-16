import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Accordion,
  AccordionItem,
  Button,
  CheckboxGroup,
  Checkbox,
  Input,
  Spinner,
} from "@nextui-org/react";
import { getPlatforms, getGenres } from "../../../app/store/actions";
import SearchBar from "../../../shared/components/SearchBar";
import validateInputFilters from "../../../shared/utils/validateInputFilters";
import style from "./GamesFilters.module.css";

export default function GamesFilters({ onApplyFilters }) {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);
  const genres = useSelector((state) => state.genres);

  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [heightPlatforms, setHeightPlatforms] = useState("h-[250px]");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [heightGenres, setHeightGenres] = useState("h-[250px]");
  const [prices, setPrices] = useState({ minPrice: "", maxPrice: "" });
  const [errorPrices, setErrorPrices] = useState({ prices: "" });
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    dispatch(getPlatforms());
    dispatch(getGenres());
  }, [dispatch]);

  const applyFilterUpdate = (field, value) => {
    const paramsObj = {
      page: 0,
      platforms: selectedPlatforms,
      genres: selectedGenres,
      minPrice: prices.minPrice,
      maxPrice: prices.maxPrice,
      name: inputValue,
      [field]: value,
    };
    onApplyFilters(paramsObj);
  };

  const handleChangePrice = (event) => {
    const { name, value } = event.target;
    const nextPrices = { ...prices, [name]: value };
    setPrices(nextPrices);
    const isValid = validateInputFilters(nextPrices, setErrorPrices);
    if (isValid) {
      applyFilterUpdate(name, value);
    }
  };

  const resetFilters = () => {
    onApplyFilters({
      page: 0,
      platforms: "",
      genres: "",
      minPrice: -1,
      maxPrice: -1,
      order: "none",
      name: "",
    });
    setInputValue("");
    setPrices({ minPrice: "", maxPrice: "" });
    setErrorPrices({ prices: "" });
    setSelectedPlatforms([]);
    setSelectedGenres([]);
  };

  return (
    <div className="w-full">
      <Accordion selectionMode="multiple" defaultExpandedKeys={["1", "2", "3", "4"]}>
        <AccordionItem key="1" aria-label="Precio" title={<p className="text-white">Precio</p>}>
          <div className="flex flex-col gap-1 w-full">
            <div className="flex justify-between w-full items-center">
              <Input
                size="sm"
                type="number"
                min="0"
                radius="none"
                name="minPrice"
                classNames={{
                  label: "text-white",
                  inputWrapper:
                    "bg-black/10 dark:hover:bg-black/20 hover:bg-black/20 shadow-base",
                  innerWrapper: "bg-transparent",
                }}
                className="flex-1"
                value={prices.minPrice}
                onChange={handleChangePrice}
                label="Min"
              />
              <p className="w-[10%] text-2xl text-white flex justify-center">-</p>
              <Input
                size="sm"
                type="number"
                min="0"
                radius="none"
                name="maxPrice"
                classNames={{
                  mainWrapper: "bg-secondary",
                  label: "text-white",
                  input: ["bg-transparent", "text-black/90 dark:text-white/90"],
                  inputWrapper:
                    "bg-black/10 dark:hover:bg-black/20 hover:bg-black/20 shadow-base",
                  innerWrapper: "bg-transparent",
                }}
                className="flex-1"
                value={prices.maxPrice}
                onChange={handleChangePrice}
                label="Max"
              />
            </div>
            {errorPrices.prices && <span className={style.error}>{errorPrices.prices}</span>}
          </div>
        </AccordionItem>

        <AccordionItem
          key="2"
          aria-label="search bar"
          title={<p className="text-white">Búsqueda</p>}
        >
          <SearchBar
            setSearchText={(value) => {
              setInputValue(value);
              applyFilterUpdate("name", value);
            }}
            searchText={inputValue}
          />
        </AccordionItem>

        <AccordionItem
          key="3"
          aria-label="platforms"
          title={<p className="text-white">Plataforma</p>}
        >
          <CheckboxGroup
            name="platforms"
            onValueChange={(nextPlatforms) => {
              setSelectedPlatforms(nextPlatforms);
              applyFilterUpdate("platforms", nextPlatforms);
            }}
            value={selectedPlatforms}
            classNames={{ base: "mx-2" }}
            className={`overflow-hidden ${heightPlatforms}`}
          >
            {platforms.length > 0 ? (
              platforms.map((platform) => (
                <Checkbox value={platform.name} key={platform.name} radius="sm">
                  <p className="text-white/80">{platform.name}</p>
                </Checkbox>
              ))
            ) : (
              <div className="w-full h-[250px] flex items-center justify-center">
                <Spinner color="primary" size="lg" />
              </div>
            )}
          </CheckboxGroup>
          <button
            type="button"
            className="mt-2 text-accent"
            onClick={() =>
              setHeightPlatforms((h) => (h === "h-[250px]" ? "h-fit" : "h-[250px]"))
            }
          >
            {heightPlatforms === "h-[250px]" ? "Ver más" : "Ver menos"}
          </button>
        </AccordionItem>

        <AccordionItem key="4" aria-label="Genero" title={<p className="text-white">Género</p>}>
          <CheckboxGroup
            name="genres"
            onValueChange={(nextGenres) => {
              setSelectedGenres(nextGenres);
              applyFilterUpdate("genres", nextGenres);
            }}
            value={selectedGenres}
            classNames={{ base: "mx-2" }}
            className={`overflow-hidden ${heightGenres}`}
          >
            {genres.length > 0 ? (
              genres.map((genre) => (
                <Checkbox value={genre.name} key={genre.name} radius="sm">
                  <p className="text-white">{genre.name}</p>
                </Checkbox>
              ))
            ) : (
              <div className="w-full h-[250px] flex items-center justify-center">
                <Spinner color="primary" size="lg" />
              </div>
            )}
          </CheckboxGroup>
          <button
            type="button"
            className="mt-2 text-accent"
            onClick={() =>
              setHeightGenres((h) => (h === "h-[250px]" ? "h-fit" : "h-[250px]"))
            }
          >
            {heightGenres === "h-[250px]" ? "Ver más" : "Ver menos"}
          </button>
        </AccordionItem>
      </Accordion>

      <div className="flex justify-center w-full mt-2 mb-4">
        <Button size="sm" variant="shadow" onClick={resetFilters} className="bg-accent">
          Restablecer
        </Button>
      </div>
    </div>
  );
}
