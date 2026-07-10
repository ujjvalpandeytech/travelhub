import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center">

        <div className="w-24 h-24 mx-auto rounded-full bg-red-100 flex items-center justify-center">
          <FaExclamationTriangle className="text-red-500 text-5xl" />
        </div>

        <h1 className="text-7xl font-extrabold text-blue-600 mt-8">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4 text-gray-800">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          <FaHome />
          Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;
