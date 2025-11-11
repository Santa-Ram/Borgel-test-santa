import { Upload, Lock, Repeat, Fingerprint } from "lucide-react";

function MarinaSect() {
  return (
    <section className="w-full bg-gray-900 text-gray-200 py-20 px-6">
      <div className="max-w-8xl mx-auto bg-[#111827]/70 backdrop-blur rounded-3xl py-16 px-10 md:px-20 border border-gray-800 shadow-lg">
        {/* Badges / Subtitle */}
        <p className="text-center text-indigo-400 font-semibold mb-3">
          BORGEL & ASSOCIÉS
        </p>

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-center text-white leading-tight mb-6">
          DROIT DE LA SANTÉ
        </h2>

        {/* Description */}
        <p className="text-center font-semibold text-2xl text-gray-400 max-w-7xl mx-auto mb-16">
          Le dossier médicale : Propriété sacrée du patient en 4 étapes !
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Item 1 */}
          <div className="flex gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl h-fit">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Push to deploy</h3>
              <p className="text-gray-400 mt-1 text-sm">
                Morbi viverra dui mi arcu sed. Tellus semper adipiscing
                suspendisse semper morbi.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl h-fit">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">SSL certificates</h3>
              <p className="text-gray-400 mt-1 text-sm">
                Sit quis amet rutrum tellus ullamcorper ultricies libero dolor
                eget.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl h-fit">
              <Repeat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Simple queues</h3>
              <p className="text-gray-400 mt-1 text-sm">
                Quisque est vel vulputate cursus. Risus proin diam nunc commodo.
              </p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="flex gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl h-fit">
              <Fingerprint className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Advanced security</h3>
              <p className="text-gray-400 mt-1 text-sm">
                Arcu egestas dolor vel iaculis in ipsum mauris tincidunt mattis
                aliquet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MarinaSect;
