import Hero from "../../Components/Hero";
import heroDevelopers from "../../assets/heroDevelopers.webp";
import { Link } from "react-router-dom";
import { developers } from "../../data/developersData";

// كل مطور من src/data/developersData.js بيظهر مرة واحدة
const initials = (name) => {
  const words = name.split(" ").filter((w) => w.length > 2);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
};

export default function Developers() {
  return (
    <div>
      <Hero
        image={heroDevelopers}
        title="Defining the Future Skyline."
        description="Great developments require more than just capital; they require a narrative. We provide the elite marketing and specialized brokerage services needed to position your landmark projects in front of the world’s most discerning buyers."
        showSocials
      />

      <section className="w-full px-9.25 pt-17.5 pb-20">
        <div className="grid grid-cols-1 gap-x-5 gap-y-22.5 sm:grid-cols-2 lg:grid-cols-3">
          {developers.map((p) => (
            <article
              key={p.slug}
              className="h-106.5 w-full flex flex-col p-3.75 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
            >
              {/* الصورة + الاسم + اللوجو كلهم Link */}
              <Link to={`/developers/${p.slug}`} className="block">
                <div className="relative h-67.75 w-full rounded-xl overflow-hidden bg-[#c9b9a6] shadow-[0_9px_15px_rgba(0,0,0,0.4)]">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  <span className="absolute top-6.25 right-0 bg-[#8E1616] text-white text-[11px] font-lato px-3.75 py-0.75 rounded-l">
                    {p.area}
                  </span>
                </div>

                <div className="flex items-center gap-2 px-2 pt-4 pb-5 min-h-20">
                  <span className="h-10 w-10 shrink-0 rounded-full bg-[#8E1616]/10 text-[#8E1616] font-playfair font-bold text-sm flex items-center justify-center">
                    {initials(p.name)}
                  </span>
                  {p.name && (
                    <div>
                      <p className="font-lato font-bold text-[15px]">{p.name}</p>
                      {p.dev && <p className="font-lato text-[9px] text-[#847D7D]">{p.dev}</p>}
                    </div>
                  )}
                </div>
              </Link>

              <Link
                to={`/developers/${p.slug}`}
                className="mt-auto text-center font-lato text-xs text-[#8E1616] border border-[#8E1616] rounded py-1.5 transition hover:bg-[#8E1616] hover:text-white"
              >
                View Projects
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}