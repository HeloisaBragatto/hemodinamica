"use client";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { Swiper, SwiperSlide } from "swiper/react";

export default function ProceedingSlider() {
  return (
    <div className="overflow-x-hidden px-2">
      <Swiper
        modules={[EffectCoverflow, Navigation, Autoplay, Pagination]}
        navigation={{ prevEl: ".prev", nextEl: ".next" }}
        autoplay={{ delay: 5000 }}
        grabCursor
        speed={800}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 30 },
          640: { slidesPerView: 2, spaceBetween: 28 },
          800: { slidesPerView: 3, spaceBetween: 28 },
        }}
        className="mt-8 justify-center !overflow-visible"
      >
        <div className="flex flex-row justify-end gap-x-2 mt-2">
          <button className="prev bg-brand-100 p-1.5 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            <IoIosArrowBack />
          </button>
          <div className="h-[2px] w-2 bg-brand-100 my-auto rounded-sm" />
          <div className="h-[2px] w-2 bg-brand-100 my-auto rounded-sm" />
          <button className="next bg-brand-100 p-1.5 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>
        {proceeding.map(({ titulo, subtitulo, descricao }, i) => (
          <SwiperSlide
            key={i}
            className="flex justify-center py-6 h-[31.25rem]"
          >
            <div className="relative">
              <div className="absolute bg-brand-100 w-40 h-40 rounded-2xl -top-2 -right-2 shadow-md shadow-black/50 -z-20" />
              <div className="absolute bg-brand-100 w-40 h-40 rounded-2xl -bottom-2 -left-2 opacity-80 shadow-md shadow-black/50 -z-20" />

              <div className="relative bg-white rounded-2xl p-6 shadow-md border border-brand-100 z-10">
                <p className="text-brand-100 font-medium text-md">
                  {subtitulo}
                </p>
                <h3 className="text-brand-100 font-bold text-2xl mb-3">
                  {titulo}
                </h3>
                <p className="text-gray-600 text-justify leading-relaxed mb-4">
                  {descricao}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

const proceeding = [
  {
    titulo: "Cateterismo Cardíaco",
    subtitulo: "Procedimentos Cardíacos",
    descricao:
      "Exame de diagnóstico que utiliza do contraste e Raio-x para  visualizar e estudar as artérias e veias presentes no coração. Utilizado para estudar a saúde do coração.",
  },
  {
    titulo: "Angioplastia Coronária",
    subtitulo: "Procedimentos Cardíacos",
    descricao:
      "Tratamento cardíaco que se utiliza de stent e balões para desobstruir veias e artérias do coração. Usado para a prevenção e tratamentos de infartos cardíacos.",
  },
  {
    titulo: "Estudo Eletrofisiológico",
    subtitulo: "Procedimentos Cardíacos",
    descricao:
      "Tratamento cardíaco que atua na prevenção e tratamento de arritmias no coração. Mede a atividade elétrica do coração e identifica possíveis alterações na mesma.",
  },
  {
    titulo: "Arteriografia Angiografia",
    subtitulo: "Procedimentos Vasculares",
    descricao:
      "Exame de diagnóstico que utiliza contraste e Raio-x para visualizar as artérias e veias de diversas partes do corpo, tais como: braços, pernas, cérebro e etc.",
  },
];
