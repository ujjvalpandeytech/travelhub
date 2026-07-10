import countries from "../data/countries";

const CountryDropdown = ({ country, setCountry }) => {
  return (
    <div className="max-w-7xl mx-auto pt-16 pb-8 px-4 flex justify-center">
      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="w-72 border rounded-lg p-3 shadow "
      >

        {countries.map((item) => (
          <option
            key={item.code}
            value={item.code}
          >
            {item.name}
          </option>
        ))}

      </select>

    </div>
  );
};

export default CountryDropdown;