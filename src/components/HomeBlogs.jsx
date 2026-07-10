import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBlogs } from "../redux/blogSlice";
import HomeBlogCard from "./HomeBlogCard";
import LoadingSpinner from "./LoadingSpinner";
import { Link } from "react-router-dom";

const HomeBlogs = () => {
  const dispatch = useDispatch();

  const { blogs, loading } = useSelector((state) => state.blogs);

  useEffect(() => {
    if (blogs.length === 0) {
      dispatch(getBlogs());
    }
  }, [dispatch, blogs.length]);

  if (loading) return <LoadingSpinner />;

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">
            <br />

          <p className="uppercase tracking-[4px] text-blue-600 font-semibold mb-3">
            Travel Stories & Tips
          </p>

          <br />
          
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mt-6"></div>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {blogs.slice(0, 3).map((blog) => (
            <HomeBlogCard key={blog.id} blog={blog} />
          ))}

        </div>
        <br />

        {/* Button */}

        <div className="flex justify-center mt-14">
            

          {/* <Link
            to="/blogs"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition hover:scale-105"
          >
            View All Blogs →
            
          </Link> */}
          
        </div>

      </div>

    </section>
  );
};

export default HomeBlogs;