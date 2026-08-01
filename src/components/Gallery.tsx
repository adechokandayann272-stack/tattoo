import { useEffect, useRef, useState } from 'react';

const images = [
  {
    src: 'https://images.pexels.com/photos/4662164/pexels-photo-4662164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage fin sur poignet',
    category: 'Fine Line',
  },
  {
    src: 'https://images.pexels.com/photos/8349189/pexels-photo-8349189.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage abstrait bras',
    category: 'Abstrait',
  },
  {
    src: 'https://images.pexels.com/photos/17945125/pexels-photo-17945125.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage coeur minimaliste',
    category: 'Minimaliste',
  },
  {
    src: 'https://images.pexels.com/photos/27411379/pexels-photo-27411379.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage détaillé avant-bras',
    category: 'Détail',
  },
  {
    src: 'https://images.pexels.com/photos/8258889/pexels-photo-8258889.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage ligne délicate',
    category: 'Fine Line',
  },
  {
    src: 'https://images.pexels.com/photos/32203198/pexels-photo-32203198.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    alt: 'Tatouage artistique main',
    category: 'Artistique',
  },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="galerie" className="py-32 md:py-40 px-6 md:px-12 bg-ink">
        <div ref={ref} className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">
              Portfolio
            </p>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-paper">
              Mes <span className="italic text-accent">réalisations</span>
            </h2>
            <div className="w-16 h-px bg-accent/40 mx-auto mt-8" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            {images.map((image, index) => (
              <div
                key={index}
                className={`group relative aspect-[3/4] overflow-hidden cursor-pointer transition-all duration-700 ${
                  visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/10 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-accent">
                    {image.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-8 right-8 text-paper/50 hover:text-paper transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <img
            src={images[selectedImage].src}
            alt={images[selectedImage].alt}
            className="max-h-[85vh] max-w-full object-contain animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
