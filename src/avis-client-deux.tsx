import logoG from "./assets/google-logo.png";

// 🖼️ Import des images locales
import img1 from './assets/Sandrine.png';
import img2 from './assets/NadegeB.png';
import img3 from './assets/Christophe.png';
import img4 from './assets/ElsaD.png';
import img5 from './assets/Randazzo.png';
import img6 from './assets/Vittiglio.png';
import img7 from './assets/Annie.png';
import img8 from './assets/Isecticlean.png';
import img9 from './assets/Cecile.png';

const testimonials = [
  { name: "Sandrine Jammes", image: img1, text: "Très satisfaite du suivi et de l'efficacité de Maître Borgel. Très clair au démarrage sur le déroulement de la procédure et aucun faux pas. Je viens d'être indemnisée tout juste 1 an après mon accident de scooter, et bien au-delà de mes espérances !" },
  { name: "Nadège B", image: img2, text: "Mon dossier est suivi par Maître Borgel depuis 14 ans, suite à un grave accident de la route. Très humain et professionnel, je suis plus que satisfaite de son travail et ne risque pas de changer d'avocat ! Merci à lui et mention spéciale pour sa super secrétaire, très professionnelle et sympathique." },
  { name: "Christophe Rovello", image: img3, text: "Suite à mon accident de moto en 2020, après avoir reçu les indemnités de mon assurance, j'ai contacté Maître Buisson qui a fait du très bon travail. Merci !" },
  { name: "Elsa D", image: img4, text: "Très satisfaite de mes échanges avec le cabinet. M. Fabien BUISSON a parfaitement suivi mon dossier. Je recommande." },
  { name: "Randazzo Nicolas", image: img5, text: "Victime de plusieurs accidents de la route, je suis toujours passé par Maître Borgel. Très à l'écoute, sérieux, et humain. Secrétariat disponible et sympathique." },
  { name: "Vittiglio Jonathan", image: img6, text: "Très très bon cabinet ! Tous autant qu’ils sont. Merci pour votre professionnalisme." },
  { name: "Annie P", image: img7, text: "Avocat à l'écoute et très réactif. Je lui ai confié plusieurs affaires en toute confiance. Je recommande." },
  { name: "Isecticlean", image: img8, text: "Cabinet très sérieux qui m’a assisté dans plusieurs affaires. Je recommande vivement." },
  { name: "Cecile Verolini", image: img9, text: "Je remercie toute l’équipe du cabinet Borgel & Associés pour leur gentillesse et leur accompagnement bienveillant. Vous pouvez leur faire confiance les yeux fermés." },
];

const TestimonialsDeux = () => {
  return (
    <section className="relative w-full py-20 px-6 bg-linear-to-b from-[#1e1b4b] via-[#1e1b4b]/90 to-[#111827] text-gray-100">
      {/* ✅ Background gradient blur */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* ✅ Titre + logo centré */}
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <div className="flex items-center gap-3 mb-2">
            <p className="text-indigo-400 uppercase font-bold text-xl">Avis Google</p>
            <img src={logoG} alt="Google logo" className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold leading-snug">
            UN ACCOMPAGNEMENT APPRÉCIÉ<br />ET NOTÉ PAR NOS CLIENTS
          </h2>
        </div>

        {/* ✅ Disposition irrégulière des cartes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-auto">
          {/* Ligne 1 */}
          <div className="lg:col-span-1 bg-gray-800/80 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/20 transition-all">
            <p className="mb-4 text-gray-300 italic">“{testimonials[0].text}”</p>
            <div className="flex items-center gap-3">
              <img src={testimonials[0].image} alt={testimonials[0].name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-semibold">{testimonials[0].name}</p>
                <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <span key={i}>★</span>)}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-gray-800/80 p-8 rounded-2xl shadow-xl hover:shadow-indigo-500/20 transition-all">
            <p className="text-xl font-medium mb-6 leading-relaxed text-gray-200">“{testimonials[1].text}”</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={testimonials[1].image} alt={testimonials[1].name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{testimonials[1].name}</p>
                  <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <span key={i}>★</span>)}</div>
                </div>
              </div>
              <span className="text-gray-400 text-sm font-semibold">★★★★★</span>
            </div>
          </div>

          <div className="bg-gray-800/80 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/20 transition-all">
            <p className="mb-4 text-gray-300 italic">“{testimonials[2].text}”</p>
            <div className="flex items-center gap-3">
              <img src={testimonials[2].image} alt={testimonials[2].name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-semibold">{testimonials[2].name}</p>
                <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <span key={i}>★</span>)}</div>
              </div>
            </div>
          </div>

          {/* Ligne 2 */}
          {testimonials.slice(3).map((t, i) => (
            <div
              key={i}
              className={`bg-gray-800/80 p-6 rounded-2xl shadow-md hover:shadow-indigo-500/20 transition-all ${
                i % 2 === 0 ? "lg:col-span-1" : "lg:col-span-2"
              }`}
            >
              <p className="text-gray-300 italic mb-4">“{t.text}”</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <div className="flex text-yellow-400">{[...Array(5)].map((_, i) => <span key={i}>★</span>)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsDeux;
