import { useEffect, useRef, useState } from 'react';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="apropos" className="py-32 md:py-40 px-6 md:px-12">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Image */}
        <div className="relative">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/28991646/pexels-photo-28991646.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="L'artiste en studio"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          {/* Decorative border */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/20 -z-10" />
        </div>

        {/* Text */}
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">
            À propos
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-paper mb-8 leading-tight">
            L'art au bout<br />
            <span className="italic text-accent">des doigts</span>
          </h2>
          <div className="w-12 h-px bg-accent/40 mb-8" />
          <div className="space-y-5 text-sm text-paper/50 font-light leading-relaxed">
            <p>
              Passionné par l'art du tatouage depuis plus de 10 ans, je me consacre à créer des pièces uniques qui reflètent la personnalité de chacun de mes clients.
            </p>
            <p>
              Spécialisé dans le fine line, le minimaliste et le géométrique, chaque tatouage est pensé comme une œuvre d'art sur peau — précis, délicat et intemporel.
            </p>
            <p>
              Mon studio, situé au cœur de Paris, est un espace calme et intimiste où la création prend tout son sens. Hygiène irréprochable et matériel de qualité professionnelle.
            </p>
          </div>

          <div className="flex gap-12 mt-12">
            <div>
              <span className="font-serif text-3xl text-accent">10+</span>
              <p className="text-xs text-paper/40 mt-1 tracking-wider uppercase">Ans d'expérience</p>
            </div>
            <div>
              <span className="font-serif text-3xl text-accent">2000+</span>
              <p className="text-xs text-paper/40 mt-1 tracking-wider uppercase">Tatouages réalisés</p>
            </div>
            <div>
              <span className="font-serif text-3xl text-accent">100%</span>
              <p className="text-xs text-paper/40 mt-1 tracking-wider uppercase">Sur mesure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
