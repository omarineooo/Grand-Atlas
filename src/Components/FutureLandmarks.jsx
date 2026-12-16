import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionTitle from "./SectionTitle";
import { developers } from "../data/developersData";

// ====== الكروت بتتاخد من بيانات المطورين نفسها (src/data/developersData.js) ======
// عدّل المطورين من هناك وهتلاقي التغيير هنا وفي صفحة Developers.
const initials = (name) => {
  const words = name.split(" ").filter((w) => w.length > 2);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
};

export default function FutureLandmarks() {
  return (
    <section className="w-full px-5 md:px-9.25 mt-16 lg:mt-55 mb-16 lg:mb-35">
      <SectionTitle title="Future Landmarks" />

      <Swiper
        modules={[Pagination]}
        pagination={{ el: ".landmarks-pagination", clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          640: { slidesPerView: 2, slidesPerGroup: 2 },
          1024: { slidesPerView: 3, slidesPerGroup: 3 },
        }}
        className="mt-14 !p-1.5"
      >
        {developers.map((d) => (
          <SwiperSlide key={d.slug} className="!h-auto">
            <article className="min-h-106.5 w-full flex flex-col p-3.75 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
              {/* صورة الكارت + الشارة */}
              <div className="relative h-67.75 w-full rounded-xl overflow-hidden bg-[#c9b9a6] shadow-[0_9px_15px_rgba(0,0,0,0.4)]">
                <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
                <span className="absolute top-6.25 right-0 bg-[#8E1616] text-white text-[11px] font-lato px-3.75 py-0.75 rounded-l">
                  {d.area}
                </span>
              </div>

              {/* اللوجو + النص */}
              <div className="flex items-center gap-2 px-2 pt-4 pb-5 min-h-20">
                <span className="h-10 w-10 shrink-0 rounded-full bg-[#8E1616]/10 text-[#8E1616] font-playfair font-bold text-sm flex items-center justify-center">
                  {initials(d.name)}
                </span>
                <div>
                  <p className="font-lato font-bold text-[15px]">{d.name}</p>
                  {d.dev && <p className="font-lato text-[9px] text-[#847D7D]">{d.dev}</p>}
                </div>
              </div>

              {/* الزرار */}
              <Link
                to={`/developers/${d.slug}`}
                className="mt-auto text-center font-lato text-xs text-[#8E1616] border border-[#8E1616] rounded py-1.5 transition hover:bg-[#8E1616] hover:text-white"
              >
                View Details
              </Link>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="landmarks-pagination flex justify-center items-center gap-2 mt-5" />
    </section>
  );
}
