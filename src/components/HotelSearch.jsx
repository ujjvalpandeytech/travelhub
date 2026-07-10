import { useState } from "react";

const HotelSearch = ({ onSearch }) => {
  const [country, setCountry] = useState("IN");

  const countries = [
    { code: "IN", name: "India" },
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "FR", name: "France" },
    { code: "AE", name: "UAE" },
    { code: "JP", name: "Japan" },
    { code: "SG", name: "Singapore" },
    { code: "TH", name: "Thailand" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(country);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row gap-4"
    >
      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="border rounded-lg p-3 flex-1"
      >
        {countries.map((item) => (
          <option key={item.code} value={item.code}>
            {item.name}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Search Hotels
      </button>
    </form>
  );
};

export default HotelSearch;