import Hero from '../../Components/Hero'
import heroHome from '../../assets/herohome.webp'
import SectionTitle from '../../Components/SectionTitle'
import Apartment1 from "../../assets/icons-cards4/Apartment1.svg"
import streamline2 from "../../assets/icons-cards4/streamline2.svg"
import smile3 from "../../assets/icons-cards4/smile3.svg"
import star4 from "../../assets/icons-cards4/star4.svg"
import home2 from "../../assets/home2.webp"
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Hacienda from "../../assets/Hand-Selected MasterpiecesImg/Hacienda.webp"
import palm from "../../assets/Hand-Selected MasterpiecesImg/Palm.webp"
import sawary from "../../assets/Hand-Selected MasterpiecesImg/Sawary.webp"
import Strategic from "../../assets/Strategic.webp"
import home4 from "../../assets/properties/home-04.jpg"
import FutureLandmarks from "../../Components/FutureLandmarks";

const projects = [
  { id: 1, title: "Palm Hills Office No.3", thumbnail: palm },
  { id: 2, title: "Hacienda Duplex No.4", thumbnail: Hacienda },
  { id: 3, title: "Sawary Family Villa", thumbnail: sawary },
  { id: 4, title: "Marassi Beach House", thumbnail: home4 },
];

const stats = [
  { icon: Apartment1, value: "48", label: "Properties Managed" },
  { icon: streamline2, value: "90M", label: "Total Managed Investments" },
  { icon: smile3, value: "500", label: "Happy Clients" },
  { icon: star4, value: "99%", label: "Client Satisfaction" },
];

export default function Home() {
  const [paginationEl, setPaginationEl] = useState(null);

  return (
    <div>
      <Hero
        image={heroHome}
        title="Redefining the Horizon of Modern Luxury Living"
        description="We believe a home should be a sanctuary of innovation and an extension of your personal brand. By combining cutting-edge market data with a keen eye for world-class design, we help you navigate the complexities of the luxury market to find a space that inspires your best work and your deepest rest"
        showSocials
        buttonText="Explore"
      />

      {/* ===== Benchmarks of Success ===== */}
      <section className="relative w-full lg:min-h-63 px-5 md:px-9.25 mt-12 lg:mt-24.5 bg-white">
        <SectionTitle title="Benchmarks of Success" />

        <div className="mt-8 lg:mt-18 lg:pl-4.25 w-full grid grid-cols-2 lg:grid-cols-4 items-stretch lg:items-start gap-3 md:gap-4 text-center">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-start gap-2 px-3 py-2.5 rounded-xl border border-[#CEC7C7] bg-white shadow-sm transition-all duration-300 hover:pb-8"
            >
              <img src={s.icon} alt="" className="w-8 h-8" />
              <p className="font-lato font-bold text-xl">{s.value}</p>
              <p className="font-lato text-xs text-[#847D7D]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== About Grand Atlas ===== */}
      <section className="relative mt-13.5 w-full px-5 md:px-9.25">
        <SectionTitle title="About Grand Atlas" />

        <div className="pt-8 lg:pt-20 w-full flex flex-col lg:flex-row gap-8 lg:gap-0">
          <img
            src={home2}
            alt="About Grand Atlas"
            className="relative w-full max-w-168.25 mx-auto lg:mx-0 lg:w-[49%] lg:shrink-0 lg:self-start aspect-[673/667] rounded-t-[60px] md:rounded-t-[100px] border-[5px] border-[#8E1616]"
          />

          <div className="w-full max-w-168.25 mx-auto lg:mx-0 lg:max-w-none lg:flex-1 lg:min-h-160.75 lg:self-start flex flex-col justify-between gap-8">
            <p className="lg:pl-14.5 lg:pt-70 flex justify-center  text-first text-[#554E4E]">
              We began with a singular, uncompromising vision: to bridge the gap between world-class architecture and the individuals who define our global culture. We recognized that for the discerning client, a home is rarely just a physical structure; it is a curated environment, a private gallery, and the ultimate expression of a life well-lived. Our journey started not in the pursuit of transactions, but in the pursuit of excellence. We set out to dismantle the traditional, high-volume real estate model in favor of a bespoke, 'private office' approach—one where quality always supersedes quantity, and where every client is treated as the sole focus of our firm,
              We don't just find you a home; we secure your peace of mind through a veil of absolute professional confidentiality.
            </p>

            <button className="w-64.5 h-11.75 mx-auto lg:mx-0 lg:ml-14.5 mb-0 lg:mb-50 flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#8E1616] to-[#C34B4B] font-lato text-white cursor-pointer hover:opacity-90 transition">
              Know More
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Hand-Selected Masterpieces ===== */}
      <section className="relative w-full lg:min-h-132.25 px-5 md:px-9.25 mt-12 lg:mt-24.5 pb-12 lg:pb-0 overflow-x-clip">
        <SectionTitle title=" Hand-Selected Masterpieces" lineWidth="w-59.25" />

        <Swiper
          key={paginationEl ? "ready" : "loading"}
          modules={[Pagination]}
          pagination={paginationEl ? { el: paginationEl, clickable: true } : false}
          spaceBetween={12}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2.1, spaceBetween: 16 },
            1024: { slidesPerView: 3.1, spaceBetween: 20 },
          }}
          slidesOffsetBefore={0}
          slidesOffsetAfter={0}
          centeredSlides={false}
          className="mt-8 lg:mt-14.25 !overflow-visible"
        >
          {projects.slice(0, 4).map((p, i) => (
            <SwiperSlide key={p.id}>
              <img
                src={p.thumbnail}
                alt={p.title}
                className="w-full h-60 sm:h-72.25 object-cover rounded-xl shadow-md"
              />
              <p className="mt-4 font-playfair font-semibold text-lg">
                {String(i + 1).padStart(2, "0")}. {p.title}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          ref={setPaginationEl}
          className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-2 pb-2"
        ></div>
      </section>

      {/* ===== Strategic Locations ===== */}
      <section className="w-full mt-12 lg:mt-24.5">
        <SectionTitle title=" Strategic Locations" />

        <img
          src={Strategic}
          alt="Strategic Locations"
          className="w-full h-56 sm:h-80 md:h-96 lg:h-auto lg:aspect-[1439/512] mt-4 lg:mt-7.25 object-cover"
        />
      </section>

      {/* ===== Future Landmarks ===== */}
      <section>
        <FutureLandmarks />
      </section>
    </div>
  )
}