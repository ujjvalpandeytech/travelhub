import {
    FaLinkedinIn,
    FaGithub,
    FaInstagram,
} from "react-icons/fa";
import profile from "../assets/profile.jpg"

const teamMembers = [
    {
        id: 1,
        name: "Ujjval Pandey",
        role: "Founder & CEO",
        image: profile,
    },
    {
        id: 2,
        name: "Sophia Williams",
        role: "Travel Expert",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: 3,
        name: "David Miller",
        role: "Hotel Manager",
        image: "https://randomuser.me/api/portraits/men/57.jpg",
    },
    {
        id: 4,
        name: "Emma Johnson",
        role: "Content Writer",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
];

const OurTeam = () => {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center mb-16">

                    <p className="text-blue-600 font-semibold uppercase tracking-widest text-2xl">
                        Meet Our Team
                    </p>
                <br />
                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2"
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-72 object-cover"
                            />

                            <div className="p-6 text-center">

                                <h3 className="text-xl font-bold text-gray-900">
                                    {member.name}
                                </h3>

                                <p className="text-blue-600 mt-2 font-medium">
                                    {member.role}
                                </p>

                                <div className="flex justify-center gap-4 mt-6">

                                    <a
                                        href="#"
                                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition"
                                    >
                                        <FaLinkedinIn />
                                    </a>

                                    <a
                                        href="#"
                                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white flex items-center justify-center transition"
                                    >
                                        <FaGithub />
                                    </a>

                                    <a
                                        href="#"
                                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-pink-500 hover:text-white flex items-center justify-center transition"
                                    >
                                        <FaInstagram />
                                    </a>

                                </div>

                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default OurTeam;