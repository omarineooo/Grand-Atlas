import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SectionTitle from "../../Components/SectionTitle";
import { ZONE_PROJECTS } from "../../data/zoneProjects";
import {
  ZONE_PROJECT_EXTRAS,
  DEFAULT_ZONE_EXTRAS,
} from "../../data/zoneProjectExtras";

export default function ZoneProjectsDetails() {
  const { id } = useParams();
  const project = ZONE_PROJECTS.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="text-center py-32 font-lato">
        <p className="text-[#847D7D] mb-6">Project not found</p>
        <Link to="/zones/projects" className="text-[#8E1616] underline">
          Back to projects
        </Link>
      </div>
    );
  }

  const extra = { ...DEFAULT_ZONE_EXTRAS, ...ZONE_PROJECT_EXTRAS[project.id] };
  const gallery = extra.images.length ? extra.images : [project.img];
  const [mainImage, ...thumbs] = gallery;

  const glance = [
    `Plot size ca.: ${extra.plot.toLocaleString()} m²`,
    `Living area ca.: ${extra.living.toLocaleString()} m²`,
    `Units: ${extra.units.toLocaleString()}`,
    `Man made Lakes: ${extra.lakes}`,
    `Playground: ${extra.playgrounds}`,
    `Public gyms: ${extra.gyms}`,
    `Schools: ${extra.schools}`,
  ];

  return (
    <div>
      <SectionTitle title={`${project.title} Project`} />

      <section className="w-full px-9.25 mt-10 pb-24">
        {/* ===== الصورة الكبيرة ===== */}
        <div className="h-[560px] rounded-2xl overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
          {mainImage && (
            <img src={mainImage} alt={project.title} className="w-full h-full object-cover" />
          )}
        </div>

        {/* ===== 5 صور صغيرة ===== */}
        {thumbs.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 basis-0 min-w-[150px] h-[180px] rounded-lg overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
            >
              {thumbs[i] && (
                <img src={thumbs[i]} alt={`${project.title} ${i + 1}`} className="w-full h-full object-cover" />
              )}
            </div>
          ))}
        </div>
        )}

        {/* ===== العنوان + لوجو المطور ===== */}
        <div className="mt-14 flex flex-wrap items-start justify-between gap-6">
          <div>
            <h1 className="font-lato text-[40px] font-bold text-[#8E1616] leading-tight">
              {project.title}
            </h1>
            <p className="mt-2 flex items-center gap-2 font-lato text-lg text-[#847D7D]">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {extra.location} — ref. {extra.ref}
            </p>
          </div>

          {/* مكان اللوجو */}
          <div className="h-16 w-48 flex items-center justify-center">
            {extra.logo ? (
              <img src={extra.logo} alt={extra.developer} className="max-h-full max-w-full object-contain" />
            ) : (
              <span className="font-lato text-sm text-[#847D7D]">{extra.developer}</span>
            )}
          </div>
        </div>

        {/* ===== At a glance + Overview ===== */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-lato text-2xl font-bold text-black">At a glance</h2>
            <ul className="mt-6 space-y-5 list-disc pl-8 marker:text-[#847D7D]">
              {glance.map((item) => (
                <li key={item} className="font-lato text-xl text-[#847D7D]">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-lato text-2xl font-bold text-black">Overview</h2>
            <p className="mt-6 font-lato text-xl text-[#847D7D] leading-9">
              {extra.overview || project.description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}