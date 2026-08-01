import { useEffect, useRef, useState, FormEvent } from 'react';

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-32 md:py-40 px-6 md:px-12 border-t border-white/5">
      <div ref={ref} className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">
            Contact
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light text-paper">
            Parlons de votre <span className="italic text-accent">projet</span>
          </h2>
          <div className="w-16 h-px bg-accent/40 mx-auto mt-8" />
        </div>

        <div
          className={`grid md:grid-cols-2 gap-16 md:gap-24 transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Info */}
          <div className="space-y-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Adresse</p>
              <p className="text-sm text-paper/50 font-light leading-relaxed">
                42 Rue de la Roquette<br />
                75011 Paris, France
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Horaires</p>
              <p className="text-sm text-paper/50 font-light leading-relaxed">
                Mardi – Samedi<br />
                10h00 – 19h00
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Email</p>
              <a href="mailto:contact@encrenoire.fr" className="text-sm text-paper/50 font-light hover:text-accent transition-colors">
                contact@encrenoire.fr
              </a>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Téléphone</p>
              <a href="tel:+33612345678" className="text-sm text-paper/50 font-light hover:text-accent transition-colors">
                +33 6 12 34 56 78
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-4">
              <a href="#" className="text-paper/30 hover:text-accent transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="text-paper/30 hover:text-accent transition-colors" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                </svg>
              </a>
              <a href="#" className="text-paper/30 hover:text-accent transition-colors" aria-label="Pinterest">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-paper/40 block mb-3">
                Nom
              </label>
              <input
                type="text"
                required
                className="w-full bg-transparent border-b border-white/10 focus:border-accent/50 outline-none py-3 text-sm text-paper font-light transition-colors duration-300"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-paper/40 block mb-3">
                Email
              </label>
              <input
                type="email"
                required
                className="w-full bg-transparent border-b border-white/10 focus:border-accent/50 outline-none py-3 text-sm text-paper font-light transition-colors duration-300"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-paper/40 block mb-3">
                Type de tatouage
              </label>
              <select
                className="w-full bg-transparent border-b border-white/10 focus:border-accent/50 outline-none py-3 text-sm text-paper/50 font-light transition-colors duration-300 appearance-none"
              >
                <option value="" className="bg-ink">Sélectionner un style</option>
                <option value="fineline" className="bg-ink">Fine Line</option>
                <option value="minimaliste" className="bg-ink">Minimaliste</option>
                <option value="geometrique" className="bg-ink">Géométrique</option>
                <option value="surmesure" className="bg-ink">Sur mesure</option>
              </select>
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-paper/40 block mb-3">
                Décrivez votre projet
              </label>
              <textarea
                rows={4}
                required
                className="w-full bg-transparent border-b border-white/10 focus:border-accent/50 outline-none py-3 text-sm text-paper font-light transition-colors duration-300 resize-none"
                placeholder="Décrivez votre idée, l'emplacement souhaité, la taille approximative..."
              />
            </div>

            <button
              type="submit"
              className="w-full border border-accent/40 text-accent text-xs tracking-[0.2em] uppercase py-4 hover:bg-accent hover:text-ink transition-all duration-500 mt-4"
            >
              {submitted ? '✓ Message envoyé' : 'Envoyer'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
