import { FaSearch } from "react-icons/fa";

const SearchBar = ({ setSearchText, searchText }) => {
  const onSearchByName = (event) => {
    event.preventDefault();
    setSearchText(event.target.value, event);
  };

  return (
    <div className="group relative flex items-center justify-center">
      <FaSearch
        width="20"
        height="20"
        fill="currentColor"
        className="absolute left-5 top-1/2 -mt-2.5 text-slate-400 pointer-events-none group-focus-within:text-blue-500"
      />

      <input
        className="bg-secondary dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none w-[90%] text-sm leading-6 text-slate-900 placeholder-slate-400 rounded-md py-2 pl-10 ring-1 ring-slate-200 shadow-sm"
        type="text"
        name="name"
        placeholder="Buscar videojuego..."
        value={searchText}
        onChange={onSearchByName}
      />
    </div>
  );
};

export default SearchBar;
