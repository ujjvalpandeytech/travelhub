import { NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const MobileMenu = ({ isOpen, setIsOpen, navLinks }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-2xl font-bold text-blue-600">
            ✈️ TravelHub
          </h2>

          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        <ul className="mt-5">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "block px-6 py-4 text-lg bg-blue-100 text-blue-600 font-semibold"
                    : "block px-6 py-4 text-lg text-gray-700 hover:bg-gray-100"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default MobileMenu;