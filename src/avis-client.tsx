import logoG from "./assets/google-logo.png";

// 🖼️ Import des images locales (tu peux ajuster les noms selon tes fichiers)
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
  {
    name: "Sandrine Jammes",
    image: img1,
    text: "Très satisfaite du suivi et de l'efficacité de Maître Borgel. Très clair au démarrage sur le déroulement de la procédure et aucun faux pas. Je viens d'être indemnisée tout juste 1 an après mon accident de scooter, et bien au-delà de mes espérances ! Je recommande fortement ce cabinet d'avocats spécialisé en dommages corporels et notamment Maitre Borgel. Au top. ",
  },
  {
    name: "Nadège B",
    image: img2,
    text: "Mon dossier est suivi par Maître Borgel depuis 14 ans, suite à un grave accident de la route. À l'époque il s'est déplacé jusque dans ma chambre d'hôpital pour me rencontrer. Très humain et professionnel, je suis plus que satisfaite de son travail et ne risque pas de changer d'avocat ! Merci à lui et mention spéciale pour sa super secrétaire, très professionnelle et sympathique ",
  },
  {
    name: "Christophe Rovello",
    image: img3,
    text: "Bonjour Suite à mon accident de moto en 2020, après avoir reçu les indemnités de mon assurance qui me semblait bas, j'ai contacté Maître Buisson qui a fait du très bon travail. Merci",
  },
  {
    name: "Elsa D ",
    image: img4,
    text: "“ Très satisfaite de mes échanges avec le cabinet, Mr Fabien BUISSON a parfaitement suivi mon dossier. Je recommande. “",
  },
  {
    name: "Randazzo Nicolas",
    image: img5,
    text: "Victimes de nombreux accidents de la route ,et récemment pour une agression, je suis toujours passé par Maître Borgel pour défendre mes droits et la juste valeur de mes indemnisations . Très a l'écoute, sérieux J'avais déjà fais appel à son père a l'époque, qui était une personne formidable, avant même qu'il ouvre son cabinet . Je recommande ce cabinet d'avocats. Secrétariat disponible et sympathique. Mr Randazzo Nicolas",
  },
  {
    name: "Vittiglio Jonathan",
    image: img6,
    text: "Très très bon cabinet ! Tous autant qu’ils sont . Merci pour votre professionnalisme.",
  },
  {
    name: "Annie P",
    image: img7,
    text: "Avocat à l'écoute très réactif, je l'avais eu pour 2 petites affaires, je viens de lui en confier une plus importante en toute confiance. Je recommande",
  },
  {
    name: "Isecticlean",
    image: img8,
    text: "Cabinet très sérieux qui m’a assisté dans plusieurs affaires , je recommande vivement.",
  },
  {
    name: "Cecile verolini",
    image: img9,
    text: "Je souhaitais remercier toute l’équipe du cabinet Borgel & associés pour leur gentillesse et particulièrement Mr Vignes qui m’a conseillée et accompagnée à chaque étape de la procédure avec bienveillance. Ils ont toujours répondu à mes interrogations avec précision, clarté et disponibilité. Vous pouvez leur faire confiance les yeux fermés.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-900 text-gray-100 w-full py-16 px-6">
      <div className="max-w-[1600px] mx-auto text-center">

        {/* ✅ Centrage du texte et du logo */}
        <div className="flex justify-center items-center gap-2 mb-2">
          <p className="text-indigo-400 uppercase font-bold text-xl">Avis client</p>
          <img src={logoG} alt="Google logo" className="w-8 h-8" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          UN ACCOMPAGNEMENT APPRÉCIÉ ET<br />NOTÉ PAR NOS CLIENTS
        </h2>

        {/* Grid of Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-2xl text-left shadow-lg hover:shadow-indigo-500/20 transition-all"
            >
              <p className="text-gray-300 mb-4">{t.text}</p>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-100">{t.name}</p>
                  {/* ⭐ 5 étoiles */}
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 text-yellow-400"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.18 3.64a1 1 0 00.95.69h3.832c.969 0 1.371 1.24.588 1.81l-3.1 2.24a1 1 0 00-.364 1.118l1.18 3.64c.3.921-.755 1.688-1.54 1.118l-3.1-2.24a1 1 0 00-1.175 0l-3.1 2.24c-.785.57-1.84-.197-1.54-1.118l1.18-3.64a1 1 0 00-.364-1.118l-3.1-2.24c-.783-.57-.38-1.81.588-1.81h3.832a1 1 0 00.95-.69l1.18-3.64z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
