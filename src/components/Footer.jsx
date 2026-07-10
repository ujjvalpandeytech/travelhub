import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-gray-300 ">
            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Company */}
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">
                            TravelHub
                        </h2>

                        <p className="leading-7 text-gray-400">
                            Discover beautiful destinations, book amazing hotels, and read
                            inspiring travel blogs—all in one place.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <a
                                href="#"
                                className="bg-white/10 p-3 rounded-full hover:bg-blue-600 transition"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                className="bg-white/10 p-3 rounded-full hover:bg-pink-600 transition"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="#"
                                className="bg-white/10 p-3 rounded-full hover:bg-sky-500 transition"
                            >
                                <FaTwitter />
                            </a>

                            <a
                                href="#"
                                className="bg-white/10 p-3 rounded-full hover:bg-blue-700 transition"
                            >
                                <FaLinkedinIn />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <a href="/" className="hover:text-blue-400 transition">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a href="/hotels" className="hover:text-blue-400 transition">
                                    Hotels
                                </a>
                            </li>

                            <li>
                                <a href="/blogs" className="hover:text-blue-400 transition">
                                    Blogs
                                </a>
                            </li>

                            <li>
                                <a href="/about" className="hover:text-blue-400 transition">
                                    About
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Explore
                        </h3>

                        <ul className="space-y-3">
                            <li>Top Destinations</li>
                            <li>Travel Guides</li>
                            <li>Best Hotels</li>
                            <li>Travel Tips</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Contact
                        </h3>

                        <div className="space-y-4">

                            <div className="flex items-center gap-3">
                                <FaMapMarkerAlt className="text-blue-500" />
                                <span>Rewa, Madhya Pradesh, India</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <FaPhoneAlt className="text-blue-500" />
                                <span>+91 XXXXX XXXXX</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <FaEnvelope className="text-blue-500" />
                                <span>travelhub@email.com</span>
                            </div>

                        </div>
                    </div>

                </div>

                <hr className="border-gray-700 my-10" />

                <div className="text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} TravelHub. All Rights Reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;