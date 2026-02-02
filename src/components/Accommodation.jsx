import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../constants';

const ROOMS = [
  {
    id: 1,
    title: "Luxury Suite",
    desc: "Modern comfort with premium amenities.",
    image: IMAGES.ROOM_LUXURY,
    price: "Start from ₹5000/night"
  },
  {
    id: 2,
    title: "Heritage Cottage",
    desc: "Experience the charm of traditional living.",
    image: IMAGES.ROOM_COTTAGE,
    price: "Start from ₹7000/night"
  },
  {
    id: 3,
    title: "Themed Villas",
    desc: "Unique themes for a memorable stay.",
    image: IMAGES.HERO_3, // Fallback image for now
    price: "Start from ₹9000/night"
  },
];

const Accommodation = () => {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Header Animation
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, scrollTrigger: {
        trigger: headerRef.current,
        start: "top 80%",
      }}
    );

    // Cards Stagger
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, scrollTrigger: {
        trigger: headerRef.current, // Start animating when header is in view
        start: "top 70%",
      }}
    );
  }, []);

  return (
    <section id="accommodation" className="py-20 bg-background/50">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-highlight uppercase tracking-widest text-sm font-medium block mb-4">Stay With Us</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Luxurious Accommodations</h2>
          <p className="text-gray-600">
            Choose from our range of exquisite rooms and cottages, each designed to provide the ultimate comfort and relaxation.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((room, index) => (
            <div 
              key={room.id}
              ref={el => cardsRef.current[index] = el}
              className="group relative h-[500px] overflow-hidden rounded-lg cursor-pointer shadow-lg"
            >
              {/* Image */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={room.image} 
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-serif text-white mb-2">{room.title}</h3>
                <p className="text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                  {room.desc}
                </p>
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                   <span className="text-highlight font-medium">{room.price}</span>
                   <button className="bg-white text-primary px-4 py-2 text-sm uppercase tracking-wider font-semibold hover:bg-highlight hover:text-white transition-colors">
                     View Details
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Accommodation;
