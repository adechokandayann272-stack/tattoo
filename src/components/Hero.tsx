export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/7908899/pexels-photo-7908899.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          alt="Tattoo studio"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-up opacity-0">
          <p className="text-xs tracking-[0.4em] uppercase text-accent mb-8 font-sans">
            Artiste tatoueur — Paris
          </p>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-wide text-paper animate-fade-up opacity-0 delay-200">
          ENCRE
          <br />
          <span className="italic text-accent">Noire</span>
        </h1>

        <div className="animate-fade-up opacity-0 delay-400">
          <div className="w-16 h-px bg-accent mx-auto mt-10 mb-8 animate-line-grow delay-600" />
          <p className="text-sm md:text-base text-paper/50 font-light max-w-lg mx-auto leading-relaxed">
            L'art du tatouage minimaliste, où chaque ligne raconte une histoire et chaque trait capture l'essence de votre vision.
          </p>
        </div>

        <div className="animate-fade-up opacity-0 delay-500 mt-12">
          <a
            href="#contact"
            className="inline-block border border-accent/40 text-accent text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-accent hover:text-ink transition-all duration-500"
          >
            Prendre rendez-vous
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in opacity-0 delay-600">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-paper/30">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-paper/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
