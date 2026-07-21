import { useSearch } from "../../context/SearchContext";

const SearchBar = () => {
    const { query, setQuery } = useSearch();

    return (
        <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar..."
            className="rounded-sm border border-gray-300 px-3 py-1 text-sm w-full md:w-56"
        />
    );
};

export default SearchBar;
