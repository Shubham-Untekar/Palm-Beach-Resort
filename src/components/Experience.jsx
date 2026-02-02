import React, { useEffect, useRef } from 'react';
import { Palmtree, Utensils, Heart, Users, Calendar } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const EXPERIENCES = [
  { icon: Palmtree, title: "Nature Stay", desc: "Reconnect with lush greenery." },
  { icon: Calendar, title: "Weekend Getaway", desc: "Perfect short break escape." },
  { icon: Heart, title: "Couple Stay", desc: "Romantic ambience & privacy." },
  { icon: Users, title: "Family Fun", desc: "Activities for all ages." },
  { icon: Utensils, title: "Event Hosting", desc: "Seamless corporate or social events." },
];

const Experience = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(gridRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, scrollTrigger: {
        trigger: gridRef.current,
        start: "top 80%",
      }}
    );
  }, []);

  return (
    <section id="experience" className="py-20 bg-primary text-white">
      <div className="container mx-auto px-6 text-center">
        <span className="text-secondary uppercase tracking-widest text-sm font-medium block mb-4">Why Choose Us</span>
        <h2 className="text-4xl md:text-5xl font-serif mb-16">The Palm Beach Experience</h2>
        
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {EXPERIENCES.map((Exp, index) => (
            <div key={index} className="flex flex-col items-center group p-6 rounded-lg hover:bg-white/5 transition-colors duration-300">
               <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-highlight group-hover:scale-110 transition-all duration-300">
                 <Exp.icon className="w-8 h-8 text-secondary group-hover:text-white" />
               </div>
               <h3 className="text-xl font-serif mb-3">{Exp.title}</h3>
               <p className="text-white/60 text-sm">{Exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
