export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#accueil" className="font-serif text-xl tracking-widest text-paper/40">
          ENCRE<span className="text-accent/40">.</span>
        </a>
        <p className="text-[11px] text-paper/20 tracking-wider">
          © {new Date().getFullYear()} ENCRE NOIRE — Tous droits réservés
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-[11px] text-paper/20 hover:text-paper/50 tracking-wider transition-colors">
            Mentions légales
          </a>
          <a href="#" className="text-[11px] text-paper/20 hover:text-paper/50 tracking-wider transition-colors">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
