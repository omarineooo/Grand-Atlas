import { Link, useParams } from "react-router-dom";
import { Building2, Dumbbell, Ruler } from "lucide-react"; // npm i lucide-react
import SectionTitle from "../../Components/SectionTitle";
import { developers } from "../../data/developersData";

const initials = (name) => {
  const words = name.split(" ").filter((w) => w.length > 2);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
};

export default function DevelopersProjects() {
  const { slug } = useParams();
  const developer = developers.find((d) => d.slug === slug);

  if (!developer) {
    return (
      <div className="py-32 text-center font-lato">
        Developer not found.{" "}
        <Link to="/developers" className="text-[#8E1616] underline">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle title="Developers Projects" />

      {/* الصورة الكبيرة */}
      <section className="w-full px-9.25 mt-12">
        <div className="relative h-131.5 rounded-2xl overflow-hidden">
          <img src={developer.img} alt={developer.name} className="w-full h-full object-cover" />
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="h-11 w-11 shrink-0 rounded-full bg-[#8E1616]/10 text-[#8E1616] font-playfair font-bold flex items-center justify-center">
            {initials(developer.name)}
          </span>
          <div>
            <h1 className="font-playfair font-bold text-2xl text-[#8E1616]">{developer.name}</h1>
            <p className="font-lato text-sm text-[#847D7D]">{developer.dev} — {developer.area}</p>
          </div>
        </div>
      </section>

      {/* كروت مشاريع المطور (5 لكل مطور) */}
      <section className="w-full px-9.25 pt-15 pb-24">
        <div className="grid grid-cols-1 gap-x-5 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {developer.projects.map((p) => {
            const to = `/developers/${developer.slug}/${p.slug}`;
            return (
              <article
                key={p.id}
                className="flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
              >
                <Link to={to}>
                  <img src={p.img} alt={p.title} className="h-71 w-full object-cover" />
                </Link>

                {/* شريط الإحصائيات */}
                <div className="grid grid-cols-3 divide-x divide-gray-300 border-b border-gray-200 py-2 text-sm text-[#847D7D] font-lato">
                  <span className="flex items-center justify-center gap-2">
                    <Building2 size={16} />
                    {p.units} Units
                  </span>
                  <span className="flex items-center justify-center gap-2">
                    <Dumbbell size={16} />
                    {p.gyms} Gyms
                  </span>
                  <span className="flex items-center justify-center gap-2">
                    <Ruler size={16} />
                    {p.area}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-4">
                  <Link to={to}>
                    <h3 className="font-playfair font-bold text-xl text-[#8E1616]">{p.title}</h3>
                  </Link>
                  <p className="mt-3 mb-5 text-sm text-[#847D7D] font-lato">{p.desc}</p>

                  <Link
                    to={to}
                    className="mt-auto text-center font-lato text-sm text-[#8E1616] border border-[#8E1616] rounded py-1.5 transition hover:bg-[#8E1616] hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}