import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Blogs from "../pages/Blogs";
import Hotels from "../pages/Hotels";
import  Favorites  from "../pages/Favorites";
import HotelDetails from "../pages/HotelDetails";
import  NotFound  from "../pages/NotFound";
import About from "../pages/About"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;