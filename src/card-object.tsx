import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import "./card-object.css";

const data = [
  {
    title: "Accident de la Circulation",
    contenu:
      "La reconnaissance de votre droit à indemnisation. Face à un événement traumatisant...",
    lien: "/accident-circulation",
  },
  {
    title: "Agressions et Infractions",
    contenu:
      "Faire reconnaître votre qualité de victime. La victime d’une infraction pénale...",
    lien: "/agressions",
  },
  {
    title: "Victimes d’Attentat",
    contenu:
      "Vous assister dans une procédure complexe et éloignée de la réalité des souffrances...",
    lien: "/victimes-attentat",
  },
  {
    title: "Accident Médical",
    contenu:
      "Vous assister et faire valoir vos droits. De 300.000 à 500.000 événements graves se...",
    lien: "/accident-medical",
  },
  {
    title: "Accident du Travail",
    contenu:
      "Une juste réparation pour les victimes d’un accident du travail...",
    lien: "/accident-travail",
  },
  {
    title: "Accident de la Vie Courante",
    contenu:
      "Une juste indemnisation dans le cadre d'une responsabilité contractuelle...",
    lien: "/accident-vie",
  },
  {
    title: "Contentieux Droit des Assurances",
    contenu:
      "L'exécution de vos garanties contractuelles. Nombre d’entre nous a souscrit...",
    lien: "/droit-assurance",
  },
  {
    title: "Réparation du Préjudice Corporel",
    contenu: "Optimiser la réparation de votre préjudice corporel...",
    lien: "/prejudice-corporel",
  },
];

function Objectif() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 5, // ✅ 5 cartes sur grand écran
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } }, // ✅ 1 carte mobile
    ],
  };

  return (
    <section className="w-full bg-gray-900 py-12 md:px-[4%]">
      <div className="max-w-[1600px] mt-30 mx-auto">
        <h2 className="text-center text-2xl font-bold oklch(96.7% 0.003 264.542) mb-8">
          NOS DOMAINES D’EXPERTISE
        </h2>

        <Slider {...settings}>
          {data.map((item, index) => (
            <div key={index} className="px-3">
              <div className="bg-neutral-200 shadow-md border border-gray-200 rounded-xl flex flex-col h-60 hover:shadow-lg hover:translate-y-1 transition-all duration-300">
                {/* En-tête avec séparateur */}
                <div className="h-[60px] flex items-center justify-center border-b border-gray-300 px-4">
                  <h3 className="text-md font-bold text-black text-center">
                    {item.title}
                  </h3>
                </div>

                {/* Contenu principal centré verticalement */}
                <div className="flex-1 p-4 flex flex-col justify-center">
                  <p className="text-gray-800 text-base text-center">
                    {item.contenu}
                  </p>
                </div>

                {/* Bouton */}
                <div className="px-4 pb-4">
                  <Link
                    to={item.lien}
                    className="inline-block w-full bg-gray-800 hover:bg-gray-900 text-white text-sm px-4 py-2 rounded-full text-center transition"
                  >
                    Lire la suite →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Objectif;
