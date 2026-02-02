import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section id="contact" className="bg-primary text-white py-0">
        <div className="flex flex-col lg:flex-row h-full">
            
            {/* Map Area */}
            <div className="lg:w-1/2 h-[400px] lg:h-auto min-h-[500px] bg-gray-300 relative">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14938.50070238698!2d72.8951247!3d20.6033592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0dd04ae8d7fbf%3A0xb9337ddf74379372!2sPalm%20Beach%20Resort!5e0!3m2!1sen!2sin!4v1770040855101!5m2!1sen!2sin" 
                    className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                    allowFullScreen="" 
                    loading="lazy"
                    title="Google Map"
                ></iframe>
            </div>

            {/* Contact Info */}
            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
                <span className="text-secondary uppercase tracking-widest text-sm font-medium mb-4 block">Visit Us</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-12">Contact & Location</h2>
                
                <div className="space-y-8">
                    <div className="flex items-start space-x-6">
                        <MapPin className="text-highlight w-6 h-6 mt-1" />
                        <div>
                            <h4 className="text-xl font-serif mb-2">Address</h4>
                            <p className="text-white/70 leading-relaxed">
                                Tithal, Valsad, <br/>
                                Gujarat 396030 <br/>
                                <span className="text-xs opacity-50 block mt-1">JV3W+85 Tithal, Gujarat</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6">
                        <Phone className="text-highlight w-6 h-6 mt-1" />
                        <div>
                            <h4 className="text-xl font-serif mb-2">Reservations</h4>
                            <p className="text-white/70">081281 49919</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6">
                         <Clock className="text-highlight w-6 h-6 mt-1" />
                        <div>
                            <h4 className="text-xl font-serif mb-2">Check-in / Out</h4>
                            <p className="text-white/70">Check-in: 11:30 am</p>
                            <p className="text-white/70">Check-out: 10:00 am</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12">
                     <button className="bg-highlight text-white px-8 py-3 w-full md:w-auto uppercase tracking-widest font-semibold hover:bg-white hover:text-primary transition-colors">
                        Get Directions
                     </button>
                </div>
            </div>

        </div>
    </section>
  );
};

export default Location;
