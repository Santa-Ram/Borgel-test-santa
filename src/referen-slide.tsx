import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import imgHero1 from "./assets/imhero-ba.png";
import imgHero2 from "./assets/garanti-av.png";
import imgHero3 from "./assets/Borgel.png";
import imgHero4 from "./assets/fabien-consult.png";
import imgHero5 from "./assets/equipe-ba.png";

const heroData = [
  {
    image: imgHero1,
    title: "AVOCATS AU BARREAU DE MARSEILLE",
    subtitle: "Nous assurons exclusivement la défense des victimes d'un préjudice corporel.",
  },
  {
    image: imgHero2,
    title: "INDEMNISATION DU DOMMAGE CORPOREL",
    subtitle: "Notre expertise au service de votre indemnisation.",
  },
  {
    image: imgHero3,
    title: "RÉPARATION DU PRÉJUDICE CORPOREL",
    subtitle: "Optimiser la réparation de votre préjudice corporel.",
  },
  {
    image: imgHero4,
    title: "AGRESSIONS ET INFRACTIONS",
    subtitle: "Nous faisons reconnaître vos droits et votre statut de victime.",
  },
  {
    image: imgHero5,
    title: "MENTION DE SPÉCIALISATION",
    subtitle: "Nos Avocats bénéficie de la Mention de Spécialisation en Droit du Dommage Corporel.",
  },
];

export default function HeroSliderref() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: false,
    arrows: false,
    fade: true, // effet fondu entre slides
  };

  return (
    <div className="relative w-full h-screen text-white overflow-hidden">
      <Slider {...settings} className="h-full">
        {heroData.map((slide, index) => (
          <div key={index} className="relative w-full h-screen">
            {/* IMAGE DE FOND */}
            <img
              src={slide.image}
              alt={`Hero ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-linear-to-t from-[#0a0a1a]/90 via-[#0a0a1a]/70 to-transparent"></div>

            {/* CONTENU */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center max-w-3xl mx-auto">
              <div className="mb-6 bg-white/10 border border-white/20 rounded-full px-4 py-1 text-sm text-indigo-300 backdrop-blur-sm">
                Avocats Spécialistes en Droit du Dommage Corporel
{" "}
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
                {slide.title}
              </h1>

              <p className="text-lg text-gray-300 mb-8 max-w-xl">
                {slide.subtitle}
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
        ))}
      </Slider>
    </div>
  );
}
