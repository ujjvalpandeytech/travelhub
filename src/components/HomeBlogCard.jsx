import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const HomeBlogCard = ({ blog }) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">

      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={`https://picsum.photos/600/350?random=${blog.id}`}
          alt={blog.title}
          className="w-full h-44 object-cover group-hover:scale-105 transition duration-500"
        />

        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          Travel
        </span>
      </div>

      {/* Content */}
      <div className="p-5">

        <h3 className="text-xl font-bold text-gray-900 line-clamp-2 mb-3">
          {blog.title}
        </h3>

        <p className="text-gray-600 text-sm leading-6 line-clamp-3 mb-5">
          {blog.body}
        </p>

        <div className="flex justify-between items-center text-sm text-gray-500 mb-5">
          <span>👁 {blog.views}</span>
          <span>👍 {blog.reactions?.likes}</span>
        </div>

        <Link
          to="/blogs"
          className="text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
        >
          Read More <FaArrowRight />
        </Link>

      </div>
    </div>
  );
};

export default HomeBlogCard;