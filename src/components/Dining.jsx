import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../constants';

const Dining = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Image Reveal Animation (Masking effect)
    gsap.fromTo(imageRef.current,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power4.out", scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }}
    );

    // Text Stagger
    gsap.fromTo(textRef.current.children,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, stagger: 0.2, scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }}
    );
  }, []);

  return (
    <section id="dining" ref={sectionRef} className="py-20 md:py-32 bg-background overflow-hidden px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Image with Reveal */}
          <div className="lg:w-3/5 relative">
            <div ref={imageRef} className="w-full h-[500px] md:h-[600px] overflow-hidden rounded-lg shadow-2xl">
              <img src={IMAGES.DINING} alt="Rooftop Dining" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[2s]" />
            </div>
            {/* Accent Box */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 -z-10 rounded-full blur-xl"></div>
          </div>

          {/* Right: Content */}
          <div ref={textRef} className="lg:w-2/5 space-y-6">
            <span className="text-highlight uppercase tracking-widest text-sm font-medium">Culinary Delights</span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
              Rooftop Dining <br/> Under The Stars
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Experience the magic of sunset dining at our rooftop restaurant. Savor gourmet cuisines crafted from fresh, local ingredients while soaking in breathtaking views of the resort and surroundings.
            </p>
            <ul className="space-y-4 pt-4">
              {['Farm-to-table ingredients', 'Candlelight dinners', 'Panoramic views', 'Signature cocktails'].map((item, i) => (
                <li key={i} className="flex items-center text-primary font-medium">
                  <span className="w-2 h-2 bg-accent rounded-full mr-4"></span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="mt-8 px-8 py-3 border border-primary text-primary uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
              View Menu
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Dining;
