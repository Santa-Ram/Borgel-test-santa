import { useState, useEffect } from "react";
import logop from "./assets/logtoborgel1.png";
import { Link } from "react-router-dom";
import { ShieldQuestionMark } from "lucide-react";

const Navbarscroll = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`navbar fixed top-0 left-0 w-full z-50 font-bold space-x-4 h-16 shadow-sm transition-all duration-300 ${
        isScrolled
          ? "bg-white/20 backdrop-blur-md shadow-md"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      <div className="navbar-start lg:hidden">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h7"
              />
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content  bg-white/20 backdrop-blur-md shadow-md rounded-box font-bold z-10 mt-3 w-40 p-2"
          >
            <li>
              <a href="#">Accueil</a>
            </li>
            <li className="relative group">
              <a className="cursor-pointer">Le Cabinet</a>
              <ul className="absolute bg-white/20 backdrop-blur-md shadow-md left-full top-0 mt-0 ml-0 w-40 hidden group-hover:block rounded-box p-2 md:hidden space-y-2">
                <li>
                  <a href="#">Présentations</a>
                </li>
                <li>
                  <a href="#">Notre équipes</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#">Nos Honoraires</a>
            </li>
            <li className="relative group">
              <a className="cursor-pointer">
                Indemnisation du dommage corporel
              </a>
              <ul className="absolute  bg-white/20 backdrop-blur-md shadow-md left-full top-0 mt-0 ml-0 w-60 hidden group-hover:block rounded-box p-px md:hidden space-y-px">
                <li>
                  <a href="#">Accident de la Circulation</a>
                </li>
                <li>
                  <a href="#">Agressions et Infractions</a>
                </li>
                <li>
                  <a href="#">Victimes d'Attentat</a>
                </li>
                <li>
                  <a href="#">Accident Médical</a>
                </li>
                <li>
                  <a href="#">Accident du Travail</a>
                </li>
                <li>
                  <a href="#">Accident de la Vie Courante</a>
                </li>
                <li>
                  <a href="#">Contentieux Droit des Assurances</a>
                </li>
                <li>
                  <a href="#">Réparation du Préjudice Corporel</a>
                </li>
                <li>
                  <a href="#">Médecin de Recours et Expertise Médicale</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#">Article</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex lg:hidden justify-center shrink-0">
        <a href="#">
          <img src={logop} alt="My Ads" className="w-15 h-15 object-contain" />
        </a>
      </div>

      <div className="hidden lg:flex justify-between items-center w-full p-1.5 sm:px-[1%] md:px-[4%]">
        <div className="flex">
          <a href="#">
            <img src={logop} alt="My Ads" className="w-25 h-25" />
          </a>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Accueil</a>
            </li>
            <li>
              <details>
                <summary>Le Cabinet</summary>
                <ul className="p-0.5 w-52  bg-white/20 backdrop-blur-md shadow-md rounded-box space-y-px">
                  <li>
                    <a href="#">Présentations</a>
                  </li>
                  <li>
                    <a href="#">Notre équipe</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a href="#">Nos Honoraires</a>
            </li>
            <li>
              <details>
                <summary>Indemnisation du dommage corporel</summary>
                <ul className="bg-white/20 fixed backdrop-blur-md bg-blur-md shadow-md p-0.5 w-80 justify-center items-center rounded-box space-y-px">
                  <li>
                    <a href="#">Accident de la Circulation</a>
                  </li>
                  <li>
                    <a href="#">Agressions et Infractions</a>
                  </li>
                  <li>
                    <a href="#">Victimes d'Attentat</a>
                  </li>
                  <li>
                    <a href="#">Accident Médical</a>
                  </li>
                  <li>
                    <a href="#">Accident du Travail</a>
                  </li>
                  <li>
                    <a href="#">Accident de la Vie Courante</a>
                  </li>
                  <li>
                    <a href="#">Contentieux Droit des Assurances</a>
                  </li>
                  <li>
                    <a href="#">Réparation du Préjudice Corporel</a>
                  </li>
                  <li>
                    <a href="#">Médecin de Recours et Expertise Médicale</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a href="#">Actualités juridiques</a>
            </li>
          </ul>
        </div>

        <div >
          <a href="#" className="flex justify-center-safe gap-0.5">FAQ<ShieldQuestionMark className="w-6 h-6 object-bottom" /></a>
        </div>
      </div>
      <div className="navbar-end lg:hidden flex right-4">
        {/* <Link
                    to={item.lien}
                    className="inline-block w-full bg-gray-800 hover:bg-gray-900 text-white text-sm px-4 py-2 rounded-full text-center transition"
                  >
                    Lire la suite →
                  </Link> */}
        <a href="#" className="">
          <ShieldQuestionMark className="w-6 white h-6 object-bottom" />
        </a>
      </div>
    </div>
  );
};

export default Navbarscroll;
