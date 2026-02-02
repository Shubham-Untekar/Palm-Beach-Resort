import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    image: IMAGES.HERO_1,
    title: "Escape To Paradise",
    subtitle: "Luxury Resort | Wedding Destination | Premium Stay"
  },
  {
    image: IMAGES.LAWN,
    title: "Nature's Embrace",
    subtitle: "Relax amidst lush green lawns and palm trees"
  },
  {
    image: IMAGES.ROOFTOP,
    title: "Dine Under The Stars",
    subtitle: "Exquisite rooftop dining experience"
  },
  {
    image: IMAGES.NIGHT_VIEW,
    title: "Magical Evenings",
    subtitle: "Unforgettable nights in luxury cottages"
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef(null);
  const textRef = useRef(null);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Animations on slide change
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Image transition
    gsap.fromTo(slideRef.current, 
      { opacity: 0.5, scale: 1.1 }, 
      { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
    );

    // Text animations
    const title = textRef.current.querySelector('h1');
    const subtitle = textRef.current.querySelector('p');
    const buttons = textRef.current.querySelector('.buttons');

    tl.fromTo([title, subtitle, buttons], 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out" }
    );

  }, [currentSlide]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-primary">
      {/* Background Image Slider */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/30 z-10" /> {/* Overlay */}
          <img
            ref={index === currentSlide ? slideRef : null}
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Content */}
      <div 
        ref={textRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4"
      >
        <p className="text-secondary tracking-[0.2em] font-light text-sm md:text-base mb-4 uppercase">
          {HERO_SLIDES[currentSlide].subtitle}
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white font-bold mb-8 leading-tight drop-shadow-lg">
          {HERO_SLIDES[currentSlide].title}
        </h1>
        
        <div className="buttons flex space-x-6 mt-8">
          <a href="#accommodation" className="px-8 py-4 bg-highlight text-white uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-primary transition-colors duration-300">
            Book Your Stay
          </a>
          <a href="#about" className="px-8 py-4 border border-white text-white uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-primary transition-colors duration-300">
             Explore Resort
          </a>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex space-x-4">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-highlight w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
