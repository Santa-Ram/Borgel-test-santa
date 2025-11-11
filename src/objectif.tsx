import './index.css'

const data = [
  { title: "Accident de la Circulation",
    contenu: "La reconnaissance de votre droit à indemnisation. Face à un événement traumatisant et souvent..."
   },
  { title: "Agressions et Infractions",
    contenu: "faire reconnaitre votre qualité de victime. La  victime  d’une  infraction pénale"
   },
  { title: "Victimes d’Attentat",
    contenu: "vous assister dans une procédure complexe et éloignée de la réalité des souffrances..."
   },
  { title: "Accident Médical",
    contenu: "vous assister et faire valoir vos droits. De 300.000 à 500.000 événements indésirables graves se..."
   },
  { title: "Accident du Travail",
    contenu: "une juste réparation pour les victimes d'un accident du travail. Pour les a ccidents du travail  et les .."
   },
  { title: "Accident de la Vie Courante",
    contenu: "une juste indemnisation dans le cadre d'une responsabilité contractuelle ou délictuelle. Chaque année en..."
   },
  { title: "Contentieux Droit des Assurances",
    contenu: "l'exécution de vos garanties contractuelles. Nombre d’entre nous a souscrit de nombreux  contrats..."
   },
  { title: "Réparation du Préjudice Corporel",
    contenu: "optimiser la réparation de votre préjudice corporel. Le contentieux de l’ indemnisation du..."
   },
  { title: "Médecin de Recours et Expertise Médicale",
    contenu: "Une juste évaluation de votre Préjudice Corporel. L' expertise médico-légale  est une..."
   }
];

function Objectif() {
  return (
    <div className="w-25 h-50 bg-blue-950 text-white flex flex-col justify-center items-center gap-4 p-6">
      {data.map((item, index) => (
        <div key={index} className="bg-blue-900 p-4 rounded-lg w-full text-center">
          {item.title}
        </div>
      ))}
    </div>
  );
}

export default Objectif;
