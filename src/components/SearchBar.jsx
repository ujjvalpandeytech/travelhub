import { FaSearch } from "react-icons/fa";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="max-w-7xl mx-auto px-5 py-8">
      <div className="relative">

        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search hotels by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-14 pr-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-lg"
        />

      </div>
    </div>
  );
};

export default SearchBar;