import { Mail, Phone, MapPin, SendHorizontal } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-linear-to-br bg-gray-800/80 text-gray-100 py-20 px-6">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* ---- COLONNE GAUCHE ---- */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Contact</h2>

          <p className="text-gray-400 mb-8">
            Vous disposez d'un droit d'accès, de modification, de rectification
            et de suppression des données qui vous concernent (art. 34 de la
            loi- « Informatique et Libertés »).
          </p>

          <ul className="space-y-6">
            <li className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-indigo-400 mt-1" />
              <div>
                <p className="text-sm text-gray-400">89, Rue Saint Jacques</p>
                <p className="text-sm text-gray-400">13006 Marseille</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-indigo-400" />
              <p className="text-sm text-gray-400">+33 4 91 33 50 00 </p>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-indigo-400" />
              <p className="text-sm text-gray-400">contact@borgel-avocat.fr</p>
            </li>
          </ul>
        </div>

        {/* ---- FORMULAIRE ---- */}
        {/* ---- FORMULAIRE ---- */}
        <form className="space-y-6 bg-gray-900/40 p-8 rounded-2xl shadow-lg backdrop-blur-md border border-gray-800">
          <p className="text-gray-400 mb-8">
            Merci de veiller à préciser vos coordonnées téléphoniques sur le
            formulaire de contact
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="Name"
                className="block text-sm font-semibold mb-2"
              >
                Nom
              </label>
              <input
                id="Name"
                type="text"
                placeholder="santa"
                className="w-full px-4 py-3 bg-gray-800 text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none border border-gray-700"
              />
            </div>

            <div>
              <label
                htmlFor="last-name"
                className="block text-sm font-semibold mb-2"
              >
                Prénom
              </label>
              <input
                id="last-name"
                type="text"
                placeholder="Ram"
                className="w-full px-4 py-3 bg-gray-800 text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none border border-gray-700"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="exemple@exemple.com"
              className="w-full px-4 py-3 bg-gray-800 text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none border border-gray-700"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold mb-2">
              Numéro téléphone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+33 6 12 34 56 78"
              className="w-full px-4 py-3 bg-gray-800 text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none border border-gray-700"
            />
          </div>

          {/* ---- VOTRE DEMANDE (Dropdown) ---- */}
          <div className="relative">
            <label className="block text-sm font-semibold mb-2">
              Votre demande
            </label>
            <select
              defaultValue="Pick a language"
              className="select select-secondary text-gray-300 select-none"
            >
              <option disabled={true}>
                Sélectionnez
              </option>
              <option>Accident de la Circulation</option>
              <option>Agressions et Infractions</option>
              <option>Victimes d'Attentat</option>
              <option>Accident Médical</option>
              <option>Accident du Travail</option>
              <option>Accident de la Vie Courante</option>
              <option>Contentieux Droit des Assurances</option>
              <option>Réparation du Préjudice Corporel</option>
              <option>Médecin de Recours et Expertise Médicale</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Votre demande..."
              className="w-full px-4 py-3 bg-gray-800 text-gray-100 resize-y rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none border border-gray-700"
            ></textarea>
          </div>

          {/* ---- CONSENTEMENT ---- */}
          <div className="flex items-start gap-2 text-xs text-gray-400">
            <input type="checkbox" className="mt-1" />
            <p>
              J'accepte que les informations saisies dans ce formulaire soient
              exploitées dans le cadre prévu par les mentions légales de ce site
              dans le but suivant : <span className="link link-primary">Archivage et transmission par email</span>.
            </p>
          </div>

          <div className="text-right">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              <li className="flex justify-center gap-1.5">
                <SendHorizontal />
                Envoyer
              </li>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
