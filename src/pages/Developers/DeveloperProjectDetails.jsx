import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SectionTitle from "../../Components/SectionTitle";
import ProjectGallery from "../../Components/ProjectGallery";
import { developers, DEFAULT_PROJECT_EXTRAS } from "../../data/developersData";

// المشروع بيتجاب بالـ slug (شكل الرابط الجديد) أو بالـ id (روابط قديمة)
const findProject = (developer, projectId) => {
  if (!developer) return null;
  return (
    developer.projects.find((p) => p.slug === projectId) ||
    developer.projects.find((p) => p.id === Number(projectId)) ||
    null
  );
};

export default function DeveloperProjectDetails() {
  const { slug, projectId } = useParams();
  const developer = developers.find((d) => d.slug === slug);
  const project = findProject(developer, projectId);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, projectId]);

  if (!developer || !project) {
    return (
      <div className="text-center py-32 font-lato">
        <p className="text-[#847D7D] mb-6">Project not found</p>
        <Link to={developer ? `/developers/${slug}` : "/developers"} className="text-[#8E1616] underline">
          Back to projects
        </Link>
      </div>
    );
  }

  const extra = { ...DEFAULT_PROJECT_EXTRAS, ...project };
  const gallery = (extra.images || []).length ? extra.images : [project.img];

  const glance = [
    `Plot size ca.: ${extra.plot.toLocaleString()} m²`,
    `Living area ca.: ${extra.living.toLocaleString()} m²`,
    `Units: ${project.units.toLocaleString()}`,
    `Man made Lakes: ${extra.lakes}`,
    `Playground: ${extra.playgrounds}`,
    `Public gyms: ${project.gyms}`,
    `Schools: ${extra.schools}`,
  ];

  return (
    <div>
      <SectionTitle title={`${project.title} Project`} />

      <section className="w-full px-9.25 mt-10 pb-24">
        {/* ===== الصورة الكبيرة + 5 صور صغيرة (دوس على أي صورة تظهرها فوق) ===== */}
        <ProjectGallery
          key={`${slug}/${projectId}`}
          images={gallery}
          title={project.title}
        />

        {/* ===== العنوان + لوجو المطور ===== */}
        <div className="mt-14 flex flex-wrap items-start justify-between gap-6">
          <div>
            <h1 className="font-lato text-[40px] font-bold text-[#8E1616] leading-tight">{project.title}</h1>
            <p className="mt-2 flex items-center gap-2 font-lato text-lg text-[#847D7D]">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {extra.location} — ref. {extra.ref}
            </p>
          </div>

          <div className="h-16 w-48 flex items-center justify-center">
            {developer.logo ? (
              <img src={developer.logo} alt={developer.dev} className="max-h-full max-w-full object-contain" />
            ) : (
              <span className="font-lato text-sm text-[#847D7D]">{developer.dev}</span>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-lato text-2xl font-bold text-black">At a glance</h2>
            <ul className="mt-6 space-y-5 list-disc pl-8 marker:text-[#847D7D]">
              {glance.map((item) => (
                <li key={item} className="font-lato text-xl text-[#847D7D]">{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-lato text-2xl font-bold text-black">Overview</h2>
            <p className="mt-6 font-lato text-xl text-[#847D7D] leading-9">
              {extra.overview || project.desc}
            </p>

            <Link
              to={`/developers/${developer.slug}`}
              className="mt-12 inline-flex items-center gap-2 font-lato text-sm text-[#8E1616] border border-[#8E1616] rounded px-6 py-2 transition hover:bg-[#8E1616] hover:text-white"
            >
              ← All {developer.name} projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
