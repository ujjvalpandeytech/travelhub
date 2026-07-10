import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiAxios,
  SiVite,
} from "react-icons/si";

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-blue-600">
          About TravelHub
        </h1>

        <p className="text-gray-600 mt-4 text-lg max-w-auto mx-auto">
          TravelHub is a modern travel web application built with React, Vite, Tailwind CSS, Redux Toolkit, and React Router. Users can explore hotels from multiple countries, view hotel details, read travel blogs, search hotels, and save their favorite hotels using Redux and Local Storage. The application consumes real-world APIs to provide dynamic travel data and delivers a clean, responsive user experience.
        </p>
      </div>

      {/* Features */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

        <h2 className="text-3xl font-bold mb-6">
          ✨ Features
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-lg">
          <li>✔ Browse Hotels by Country</li>
          <li>✔ Hotel Details Page</li>
          <li>✔ Travel Blogs</li>
          <li>✔ Favorite Hotels</li>
          <li>✔ Search Hotels</li>
          <li>✔ Responsive Design</li>
          <li>✔ Redux State Management</li>
          <li>✔ API Integration</li>
        </ul>
          <br />
      </div>
       
      {/* Developer */}
      <div className=" text-black rounded-2xl p-10 text-center">

        <h2 className="text-3xl font-bold">
          Developed by
        </h2>

        <h3 className="text-2xl mt-3 font-semibold">
          Ujjval Pandey
        </h3>

        <p className="mt-3 text-lg">
          MERN Stack Developer passionate about building responsive,
          modern, and user-friendly web applications.
        </p>

        <div className="flex justify-center gap-8 mt-6">

          <a
            href="https://github.com/ujjvalpandeytech"
            target="_blank"
            rel="noreferrer"
            className="text-4xl hover:text-gray-300 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ujjval-pandey-78b00a360?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="text-4xl hover:text-gray-300 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

    </div>
  );
};

export default About;