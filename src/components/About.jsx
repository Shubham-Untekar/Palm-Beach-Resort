import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../constants';

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const leftCol = el.querySelector('.left-col');
    const rightCol = el.querySelector('.right-col');

    gsap.fromTo(leftCol, 
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, scrollTrigger: {
        trigger: el,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }}
    );

    gsap.fromTo(rightCol, 
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1, delay: 0.2, scrollTrigger: {
        trigger: el,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }}
    );
  }, []);

  return (
    <section ref={containerRef} id="about" className="py-20 md:py-32 bg-background overflow-hidden relative">
      {/* Background Texture/Pattern could go here */}
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Column: Story */}
          <div className="left-col md:w-1/2 space-y-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-[1px] w-12 bg-highlight"></div>
              <span className="text-highlight uppercase tracking-widest text-sm font-medium">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight">
              A Sanctuary of <br/> <span className="italic text-accent">Peace & Luxury</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nestled amidst the swaying palms and lush greenery, Palm Beach Resort is more than just a destination; it is an experience designed to reconnect you with nature. From our heritage cottages to our modern luxury suites, every corner tells a story of elegance and tranquility.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Whether you are planning a dream countryside wedding, a corporate retreat, or a romantic weekend getaway, our dedicated team ensures your stay is nothing short of perfection.
            </p>
            <button className="text-primary border-b border-primary pb-1 uppercase tracking-widest text-sm hover:text-highlight hover:border-highlight transition-colors mt-4">
              Read More About Us
            </button>
          </div>

          {/* Right Column: Image Collage */}
          <div className="right-col md:w-1/2 relative h-[500px] w-full">
            <div className="absolute top-0 right-0 w-3/4 h-3/4 overflow-hidden rounded-lg shadow-2xl z-10">
               <img src={IMAGES.COTTAGE_EXT} alt="Cottage" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="absolute bottom-0 left-0 w-3/5 h-3/5 overflow-hidden rounded-lg shadow-xl border-8 border-white z-20">
               <img src={IMAGES.LAWN} alt="Lawn" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
