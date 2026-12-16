import { Link } from "react-router-dom";
import SectionTitle from "../../Components/SectionTitle";
import imgzone from "../../assets/zonesImg/imgzone.webp";
import { ZONE_PROJECTS } from "../../data/zoneProjects";

const UnitsIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="1" />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
  </svg>
);

const GymIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" />
  </svg>
);

const AreaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4v16h16" />
    <path d="M4 20L16 8" />
    <path d="M9 20v-3M14 20v-6" />
  </svg>
);

export default function ZonesProjects() {
  return (
    <div>
      <SectionTitle title=" Zone Projects" />

     
      <section className="w-full px-9.25 mt-12">
        <div className="relative h-131.5 rounded-2xl overflow-hidden ]">
          <img src={imgzone} alt="Zone Projects" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* ===== سكشن الكروت ===== */}
      <section className="w-full px-4 sm:px-9.25 mt-24 mb-24">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-x-5 gap-y-16">
    {ZONE_PROJECTS.map((p) => (
      <article
        key={p.id}
        className="w-full max-w-110.5 min-h-132.25 flex flex-col bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.18)] overflow-hidden"
      >
        {/* الصورة */}
        <div className="h-71 bg-[#c9b9a6]">
          {p.img && (
            <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
          )}
        </div>

        {/* وحدات / جيم / مساحة */}
        <div className="flex items-center py-2.5 border-b border-[#CEC7C7] text-xs font-lato text-[#9A7B5A]">
          <div className="flex-1 flex items-center justify-center gap-1.5">
            <UnitsIcon />
            <span>{p.units} Units</span>
          </div>

          <span className="h-5 w-px bg-[#CEC7C7]" />

          <div className="flex-1 flex items-center justify-center gap-1.5">
            <GymIcon />
            <span>{p.gyms} Gyms</span>
          </div>

          <span className="h-5 w-px bg-[#CEC7C7]" />

          <div className="flex-1 flex items-center justify-center gap-1.5">
            <AreaIcon />
            <span>{p.area.toLocaleString()}m</span>
          </div>
        </div>

        <div className="flex flex-col flex-1 p-4">
          <h3 className="font-playfair text-[20px] font-semibold text-[#8E1616]">
            {p.title}
          </h3>

          <p className="mt-3 mb-4 text-xs text-[#847D7D] line-clamp-3">
            {p.description}
          </p>

          <Link
            to={`/zones/projects/${p.id}`}
            className="mt-auto text-center font-lato text-xs text-[#8E1616] border border-[#8E1616] rounded py-1.5 transition hover:bg-[#8E1616] hover:text-white"
          >
            View Details
          </Link>
        </div>
      </article>
    ))}
  </div>
</section>
    </div>
  );
}