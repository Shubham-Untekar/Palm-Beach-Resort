import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CTA = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
       gsap.fromTo(sectionRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%"
        }}
       );
    }, []);

    return (
        <section className="bg-primary text-white py-24 text-center">
            <div ref={sectionRef} className="container mx-auto px-6">
                <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
                    Ready For Your <br/> <span className="text-secondary italic">Perfect Getaway?</span>
                </h2>
                <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                    Book your stay now and immerse yourself in luxurty, nature, and tranquility.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                    <button className="bg-highlight px-10 py-4 text-white uppercase tracking-widest font-semibold hover:bg-white hover:text-primary transition-colors text-lg w-full md:w-auto">
                        Book Now
                    </button>
                    <button className="border border-white/30 px-10 py-4 text-white uppercase tracking-widest font-semibold hover:bg-white hover:text-primary transition-colors text-lg w-full md:w-auto">
                        WhatsApp Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
