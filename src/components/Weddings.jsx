import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../constants';

const Weddings = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Parallax Effect for Background
    gsap.fromTo(sectionRef.current,
      { backgroundPosition: "50% 0%" },
      { backgroundPosition: "50% 20%", ease: "none", scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }}
    );

    // Text Fade In
    gsap.fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
      }}
    );
  }, []);

  return (
    <section 
      id="events"
      ref={sectionRef}
      className="relative h-[80vh] w-full flex items-center justify-center bg-fixed bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${IMAGES.WEDDING})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div> {/* Overlay */}

      <div ref={textRef} className="relative z-10 text-center text-white px-6">
        <span className="uppercase tracking-[0.3em] text-sm md:text-base font-light mb-4 block">Celebrations</span>
        <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
          Perfect Destination For <br /> Weddings & Events
        </h2>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light">
          Create unforgettable memories with a backdrop of nature's finest views. From intimate gatherings to grand celebrations.
        </p>
        <button className="bg-white text-primary px-10 py-4 uppercase tracking-widest font-semibold hover:bg-highlight hover:text-white transition-colors duration-300">
          Plan Your Event
        </button>
      </div>
    </section>
  );
};

export default Weddings;
