import imgHero from "./assets/imhero-ba.png";

export default function HeroSectionRef() {
  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden">
      {/* IMAGE DE FOND */}
      <img
        src={imgHero}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      {/* OVERLAY BLEUTÉ */}
      <div className="absolute inset-0 bg-linear-to-t from-[#0a0a1a]/90 via-[#0a0a1a]/70 to-transparent"></div>

      {/* CONTENU HERO */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center max-w-3xl mx-auto">
        <div className="mb-6 bg-white/10 border border-white/20 rounded-full px-4 py-1 text-sm text-indigo-300 backdrop-blur-sm">
          le cabinet borgel & associés arrive sur instagram{" "}
          <a
            href="https://www.instagram.com/ban.santa06/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
          >
            Click →
          </a>
        </div>

        <h1 className="text-3xl lg:text-5xl font-extrabold leading-tight mb-6">
          AVOCATS
          <br />
          AU BARREAU DE MARSEILLE
        </h1>

        <p className="text-lg text-gray-300 mb-8 max-w-xl">
          Nous assurons exclusivement la défense des victimes d'un préjudice
          corporel.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-md font-semibold">
            Contacter-nous
          </button>
          <button className="px-6 py-3 bg-transparent border border-white/30 hover:border-white/60 rounded-md font-semibold">
            En savoir plus →
          </button>
        </div>
      </div>
    </div>
  );
}
