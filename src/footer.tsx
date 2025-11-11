// Footer.jsx
import {
  Mail,
  Phone,
  MapPin,
  Bell,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import LogoBas from "./assets/logo-ba.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      {/* --- Conteneur global --- */}
      <div className="w-full px-4 md:px-[4%]">

        {/* === TÊTE DU FOOTER (Logo + Réseaux sociaux) === */}
        <div className="flex items-center justify-between w-full pb-8">
          {/* --- Logo à gauche --- */}
          <div>
            <a href="#">
              <img
                src={LogoBas}
                alt="Logo-end"
                className="w-40 object-contain"
              />
            </a>
          </div>

          {/* --- Réseaux sociaux à droite --- */}
          <ul className="flex items-center gap-5">
            <li>
              <a href="#" className="hover:text-white transition">
                <Facebook size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                <Instagram size={20} />
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                <Linkedin size={20} />
              </a>
            </li>
          </ul>
        </div>

        {/* --- DIVIDER entre la tête et les colonnes du footer --- */}
        <div className="border-t border-gray-500 mb-10"></div>

        {/* === COLONNES DU FOOTER (Navigation, Domaines, Contact, Newsletter) === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-neutral-content">
          {/* --- Navigation --- */}
          <div>
            <h6 className="footer-title text-white mb-3">Navigation</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Le Cabinet</a></li>
              <li><a href="#" className="hover:text-white transition">Nos Honoraires</a></li>
              <li><a href="#" className="hover:text-white transition">Équipe</a></li>
              <li><a href="#" className="hover:text-white transition">Actualités juridiques</a></li>
            </ul>
          </div>

          {/* --- Domaines --- */}
          <div>
            <h6 className="footer-title text-white mb-3">Domaines</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Accident de la Circulation</a></li>
              <li><a href="#" className="hover:text-white transition">Agressions et Infractions</a></li>
              <li><a href="#" className="hover:text-white transition">Victimes d’Attentat</a></li>
              <li><a href="#" className="hover:text-white transition">Accident du Travail</a></li>
            </ul>
          </div>

          {/* --- Contact --- */}
          <div>
            <h6 className="footer-title text-white mb-3">Contactez-nous :</h6>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-300" />
                <a href="mailto:contact@borgel-avocat.fr" className="hover:text-white">
                  contact@borgel-avocat.fr
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-300" />
                <a href="tel:+33491335000" className="hover:text-white">
                  04 91 33 50 00
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-300 mt-1" />
                <p>89, Rue Saint Jacques 13006 Marseille</p>
              </li>
            </ul>
          </div>

          {/* --- Newsletter --- */}
          <div>
            <h6 className="footer-title text-white mb-3">
              Recevez nos dernières actualités juridiques
            </h6>
            <div className="flex items-center bg-gray-600 rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Votre e-mail"
                className="w-full px-3 py-2 bg-transparent outline-none text-sm placeholder-gray-400"
              />
              <button className="bg-green-600 hover:bg-green-700 p-2 transition">
                <Bell size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* --- DIVIDER entre les colonnes et le bas du footer --- */}
        <div className="border-t border-gray-500 mt-10 mb-6"></div>

        {/* === BAS DU FOOTER (droits + liens légaux) === */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© 2025 Cabinet d’Avocats. Tous droits réservés.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-white transition">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition">Conditions générales</a>
            <a href="#" className="hover:text-white transition">Paramètres des cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
