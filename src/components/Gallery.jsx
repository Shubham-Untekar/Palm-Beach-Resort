import React, { useState } from 'react';
import { X } from 'lucide-react';
import { IMAGES } from '../constants';

const GALLERY_IMAGES = [
    IMAGES.LAWN, IMAGES.COTTAGE_EXT, IMAGES.ROOFTOP, IMAGES.NIGHT_VIEW,
    IMAGES.ROOM_LUXURY, IMAGES.WEDDING, IMAGES.DINING, IMAGES.POOL
];

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section id="gallery" className="py-20 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                     <span className="text-highlight uppercase tracking-widest text-sm font-medium">Visual Journey</span>
                     <h2 className="text-4xl md:text-5xl font-serif text-primary">Glimpses of Paradise</h2>
                </div>

                {/* Masonry-style Grid (using simple CSS grid for now) */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                    {GALLERY_IMAGES.map((img, index) => (
                        <div 
                            key={index} 
                            className="break-inside-avoid overflow-hidden rounded-lg cursor-zoom-in group relative"
                            onClick={() => setSelectedImage(img)}
                        >
                            <img 
                                src={img} 
                                alt={`Gallery ${index}`} 
                                className="w-full h-auto transform transition-transform duration-500 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button 
                         className="absolute top-6 right-6 text-white hover:text-highlight transition-colors"
                         onClick={() => setSelectedImage(null)}
                    >
                        <X size={40} />
                    </button>
                    <img 
                        src={selectedImage} 
                        alt="Full View" 
                        className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-sm" 
                    />
                </div>
            )}
        </section>
    );
};

export default Gallery;
