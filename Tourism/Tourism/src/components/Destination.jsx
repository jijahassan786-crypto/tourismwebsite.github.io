import React, { useState } from "react";

const destinations = [
  {
    id: 1,
    country: "Japan",
    image: "/Assets/JP.jpg",
    description:
      "Experience modern cities, cherry blossoms, and peaceful temples.",
  },
  {
    id: 2,
    country: "Switzerland",
    image: "/Assets/SW.jpg",
    description:
      "Enjoy breathtaking mountains, lakes, and snowy landscapes.",
  },
  {
    id: 3,
    country: "Turkey",
    image: "/Assets/TY.png",
    description:
      "Discover rich history, stunning mosques, and magical skies.",
  },
  {
    id: 4,
    country: "Indonesia",
    image: "/Assets/ind.jpg",
    description:
      "Relax on tropical islands with crystal-clear beaches.",
  },
  {
    id: 5,
    country: "South Korea",
    image: "/Assets/SK.png",
    description:
      "Explore vibrant nightlife and beautiful modern culture.",
  },
  {
    id: 6,
    country: "Pakistan",
    image: "/Assets/PK.jpg",
    description:
      "Visit the majestic northern areas filled with beauty.",
  },
  {
    id: 7,
    country: "New Zealand",
    image: "/Assets/Nz.jpg",
    description:
      "Discover dreamy mountains, lakes, and green valleys.",
  },
  {
    id: 8,
    country: "Maldives",
    image: "/Assets/MV.png",
    description:
      "Enjoy luxurious water villas and peaceful ocean views.",
  },
  {
    id: 9,
    country: "France",
    image: "/Assets/fr.jpg",
    description:
      "Experience romantic streets, fashion, and iconic landmarks.",
  },
 
];

const Destinations = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="bg-[#f8fafc] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Explore Beautiful Destinations
          </h2>

          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Discover the world’s most beautiful places and create unforgettable memories.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {destinations.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden rounded-[30px] shadow-xl cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              
              {/* Image */}
              <img
                src={item.image}
                alt={item.country}
                className={`w-full h-[430px] object-cover transition-all duration-700 ${
                  hovered === item.id ? "scale-110" : "scale-100"
                }`}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Glass Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 backdrop-blur-md bg-white/10 border-t border-white/20">
                
                <h3 className="text-white text-3xl font-bold tracking-wide">
                  {item.country}
                </h3>

                <p className="text-gray-200 text-sm mt-3 leading-6">
                  {item.description}
                </p>

                {/* Button */}
                <button className="mt-5 px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-black hover:text-white transition-all duration-300">
                  Explore More
                </button>
              </div>

              {/* Glow Effect */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/20 blur-3xl rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;