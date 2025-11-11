import palaisImg from './assets/palais-marseille.png'
import logoB from './assets/logtoborgel1.png'

export default function SectionAnnonce() {
  return (
    <section className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-indigo-500),transparent)] opacity-10"></div>
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-gray-900 shadow-xl ring-1 shadow-indigo-500/5 ring-white/5 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center"></div>
      <div className="mx-auto max-w-2xl lg:max-w-7xl">
        <img
          src= { logoB }
          alt=""
          className="mx-auto h-24 w-24"
        />
        <figure className="mt-10">
          <blockquote className="text-center text-xl/8 font-semibold text-white sm:text-2xl/9">
            <p>
              “Le préjudice professionnel ne dépend pas uniquement la gravités des
              séquelles mais également de leur impact sur le sphère
              professionnelle. Par une décision rendue le 4 novembre 2024 par la
              commission d'indemnisation des victimes, nous avons obtenue
              l'indemnisation du préjudice professionnel d'un agent de sécurité
              agressé dans le cadre de son activité alors qu'il présentait déjà
              un état antérieur qui avait fragilisé l'exercice de sa profession
              et que les séquelles en lien avec l'agression n'ont justifié d'un
              taux d'incapacité que de 4%. L'indemnisation a été fixée à
              110,000€ en plus de la rente accident de travail alors que le
              fonds de garantie ne proposait que 12,000€.”
            </p>
          </blockquote>
          <figcaption className="mt-10">
            <img
              src= { palaisImg }
              alt=""
              className="mx-auto size-10 rounded-full"
            />
            <div className="mt-4 flex items-center justify-center space-x-3 text-base">
              <div className="font-semibold text-white">Palais de justice</div>
              <svg
                viewBox="0 0 2 2"
                width="3"
                height="3"
                aria-hidden="true"
                className="fill-white"
              >
                <circle r="1" cx="1" cy="1" />
              </svg>
              <div className="text-gray-400">de Marseille</div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
