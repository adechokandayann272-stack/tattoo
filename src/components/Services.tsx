import { useEffect, useRef, useState } from 'react';

const services = [
  {
    number: '01',
    title: 'Fine Line',
    description:
      'Des lignes fines et précises pour des tatouages délicats et élégants. Parfait pour un premier tatouage ou une pièce subtile.',
  },
  {
    number: '02',
    title: 'Minimaliste',
    description:
      'L\'essence de votre idée capturée en quelques traits. Simplicité, pureté et impact visuel maximal avec un minimum d\'éléments.',
  },
  {
    number: '03',
    title: 'Géométrique',
    description:
      'Formes géométriques, mandalas et motifs sacrés. La précision mathématique au service de l\'art corporel.',
  },
  {
    number: '04',
    title: 'Sur mesure',
    description:
      'Création 100% personnalisée à partir de votre idée. Ensemble, nous donnons vie à votre vision unique.',
  },
];

export default function Services() {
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
    <section id="services" className="py-32 md:py-40 px-6 md:px-12 border-t border-white/5">
      <div ref={ref} className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">
            Prestations
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-paper">
            Mes <span className="italic text-accent">services</span>
          </h2>
          <div className="w-16 h-px bg-accent/40 mx-auto mt-8" />
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group border-t border-white/5 last:border-b py-10 md:py-14 flex flex-col md:flex-row md:items-center gap-6 md:gap-16 transition-all duration-700 cursor-default ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <span className="font-serif text-accent/30 text-lg md:text-xl">
                {service.number}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-paper group-hover:text-accent transition-colors duration-300 md:w-48 shrink-0">
                {service.title}
              </h3>
              <p className="text-sm text-paper/40 font-light leading-relaxed flex-1">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pricing note */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-xs text-paper/30 tracking-wider">
            Tarifs à partir de 80€ — Devis personnalisé sur demande
          </p>
        </div>
      </div>
    </section>
  );
}
