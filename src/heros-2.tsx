// HeroSlider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import logo from './assets/garanti-av.png';
import { MoveRight } from "lucide-react";
import img3 from './assets/garanti-av.png'

// Import des styles nécessaires
export default function HeroSlider() {
  return (
    <div className="w-20 h-30">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation
        className="h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={img3}
              alt="Slide 1"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white">
              <li className="items-center">
                <ul>
                  <img src={logo} alt="logo-slider1" className="w-50" />
                </ul>
                <ul className="text-4xl font-bold mb-3">
                  Avocat au Barreau de Marseille
                </ul>

                <ul>
                  <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold">
                    En savoir plus
                    <span>
                      <MoveRight />
                    </span>
                  </button>
                </ul>
              </li>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src="/images/slide2.jpg"
              alt="Slide 2"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/70 flex flex-col justify-center items-center text-white">
              <h2 className="text-4xl font-bold mb-3">Fruits et légumes bio</h2>
              <p className="text-lg mb-6 max-w-xl text-center">
                Découvrez la qualité et la fraîcheur du Potager
              </p>
              <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold justify-center">
                Commander maintenant
              </button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
