const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <img
        src={`https://picsum.photos/600/400?random=${blog.id}`}
        alt={blog.title}
        className="w-full h-56 object-cover"
      />

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 line-clamp-2">
          {blog.title}
        </h2>

        <p className="text-gray-600 leading-7 text-sm line-clamp-4 flex-1">
          {blog.body}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-5">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center border-t mt-6 pt-4 text-gray-500 text-sm">
          <span>👍 {blog.reactions?.likes ?? 0}</span>
          <span>👎 {blog.reactions?.dislikes ?? 0}</span>
          <span>👁️ {blog.views ?? 0}</span>
        </div>

        {/* Button */}
        <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300">
          Read More →
        </button>
      </div>
    </div>
  );
};

export default BlogCard;