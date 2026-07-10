import hero from "../assets/hero.jpg"
import { Link } from "react-router-dom"

const Hero = () => {
    return (
        <section
            className="relative h-[90vh] bg-cover bg-center"
            style={{ backgroundImage: `url(${hero})` }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
                <div className="text-white max-w-3xl mt-12 md:mt-20">

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-8">
                        Explore The World
                        <br />
                        With TravelHub
                    </h1>

                    <p className="mt-10 text-gray-200 text-lg">
                        Find the best hotels, amazing destinations,
                        and unforgettable travel experiences.
                    </p>
                
                    <div className="mt-12 flex gap-6 flex-wrap">
                        <Link to="/hotels">
                            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
                                Explore Hotels
                            </button>
                        </Link>

                        <Link to="/blogs">
                            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
                                Read Blogs
                            </button>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;