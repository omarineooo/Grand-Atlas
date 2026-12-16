import Hero from "../../Components/Hero";
import heroUnits from "../../assets/heroUnits.webp";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { UNITS } from "../../data/units"; // عدّل المسار حسب مكان ملف الداتا عندك

const EMPTY = { q: "", bedrooms: "", developer: "", zone: "", project: "", status: "", price: "" };

const PRICE_RANGES = [
  { label: "Under 5M", value: "0-5000000" },
  { label: "5M - 10M", value: "5000000-10000000" },
  { label: "10M - 20M", value: "10000000-20000000" },
  { label: "20M - 40M", value: "20000000-40000000" },
  { label: "40M+", value: "40000000-999999999" },
];

const unique = (list, key) => [...new Set(list.map((u) => u[key]))];

// الداتا ثابتة، فنحسب القوائم دي مرة واحدة برّه الكومبوننت
const DEVELOPERS = unique(UNITS, "developer");
const ZONES = unique(UNITS, "zone");

// قايمة منسدلة بشكل الفلتر
function Select({ value, onChange, placeholder, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 min-w-32 bg-transparent px-4 py-4 font-lato text-[#847D7D] outline-none cursor-pointer"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
  );
}

const BedIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18V7" />
    <path d="M3 14h18v4" />
    <path d="M21 14v-2a3 3 0 0 0-3-3h-7v5" />
    <circle cx="7" cy="11" r="1.5" />
  </svg>
);

const BathIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2z" />
    <path d="M6 12V6a2 2 0 0 1 4 0" />
    <path d="M7 18l-1 2M17 18l1 2" />
  </svg>
);

const AreaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4v16h16" />
    <path d="M4 20L16 8" />
    <path d="M9 20v-3M14 20v-6" />
  </svg>
);

export default function Units() {
  const [form, setForm] = useState(EMPTY); // اللي المستخدم بيكتبه
  const [applied, setApplied] = useState(EMPTY); // اللي اتطبق بعد الضغط على Search

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  // لما تختار مطوّر، المشاريع تتحدد على مشاريعه بس
  const setDeveloper = (val) => setForm((f) => ({ ...f, developer: val, project: "" }));
  const projectOptions = unique(
    form.developer ? UNITS.filter((u) => u.developer === form.developer) : UNITS,
    "project"
  );

  // الفلترة
  const results = useMemo(() => {
    return UNITS.filter((u) => {
      if (applied.q) {
        const q = applied.q.trim().toLowerCase();
        const text = `${u.title} ${u.developer} ${u.project} ${u.zone}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      if (applied.bedrooms && u.bedrooms !== Number(applied.bedrooms)) return false;
      if (applied.developer && u.developer !== applied.developer) return false;
      if (applied.zone && u.zone !== applied.zone) return false;
      if (applied.project && u.project !== applied.project) return false;
      if (applied.status && u.status !== applied.status) return false;
      if (applied.price) {
        const [min, max] = applied.price.split("-").map(Number);
        if (u.price < min || u.price > max) return false;
      }
      return true;
    });
  }, [applied]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setApplied(form);
  };

  const handleReset = () => {
    setForm(EMPTY);
    setApplied(EMPTY);
  };

  return (
    <div>
      <Hero
        image={heroUnits}
        title="Where Visionary Design Meets Daily Life"
        description="Experience a collection of residences designed as personal sanctuaries. Each unit balances expansive city views with artisanal textures and quiet, light-filled interiors to create the ultimate retreat from the world"
        showSocials
      />

      <section className="w-full px-9.25 mt-24.5">
        {/* ===== شريط البحث ===== */}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap items-stretch rounded-lg border border-[#C34B4B] divide-x divide-[#CEC7C7] overflow-hidden">
            <input
              type="text"
              value={form.q}
              onChange={(e) => set("q")(e.target.value)}
              placeholder="Search Property"
              className="flex-[1.5] min-w-48 px-4 py-4 font-lato outline-none placeholder:text-[#847D7D]"
            />
            <Select value={form.bedrooms}  onChange={set("bedrooms")}  placeholder="Bedrooms"    options={[1, 2, 3, 4, 5]} />
            <Select value={form.developer} onChange={setDeveloper}     placeholder="Developer"   options={DEVELOPERS} />
            <Select value={form.zone}      onChange={set("zone")}      placeholder="Zone"        options={ZONES} />
            <Select value={form.project}   onChange={set("project")}   placeholder="Projects"    options={projectOptions} />
            <Select value={form.status}    onChange={set("status")}    placeholder="Status"      options={["Available", "Sold"]} />
            <Select value={form.price}     onChange={set("price")}     placeholder="Price Range" options={PRICE_RANGES} />
          </div>

          <div className="flex justify-center gap-4 mt-10">
            <button
              type="submit"
              className="w-64.5 h-11.75 rounded-lg bg-linear-to-r from-[#8E1616] to-[#C34B4B] font-lato text-white cursor-pointer hover:opacity-90 transition"
            >
              Search
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="w-40 h-11.75 rounded-lg border border-[#8E1616] font-lato text-[#8E1616] cursor-pointer transition hover:bg-[#8E1616] hover:text-white"
            >
              Reset
            </button>
          </div>
        </form>

        {/* ===== النتايج ===== */}
        <div className="mt-16">
          {results.length === 0 && (
            <p className="text-center font-lato text-[#847D7D]">No units found</p>
          )}

          <div className="flex flex-wrap px- justify-center gap-x-[50px] gap-y-[116px]">
            {results.map((u) => (
              <article
                key={u.id}
                className="w-[360px] flex flex-col bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.18)] overflow-hidden"
              >
                {/* الصورة + شارة الحالة */}
                <div className="relative h-71 bg-[#c9b9a6]">
                  {u.img && (
                    <img src={u.img} alt={u.title} className="w-full h-full object-cover" />
                  )}
                  <span
                    className={`absolute top-6 right-1 px-3 py-0.5 text-[11px] font-lato text-white rounded-l ${
                      u.status === "Available" ? "bg-green-500" : "bg-[#8E1616]"
                    }`}
                  >
                    {u.status}
                  </span>
                </div>

                {/* غرف / حمامات / مساحة */}
                <div className="flex items-center py-2.5 border-b border-[#CEC7C7] text-xs font-lato text-[#9A7B5A]">
                  <div className="flex-1 flex items-center justify-center gap-1.5">
                    <BedIcon />
                    <span>{u.bedrooms} Bedrooms</span>
                  </div>

                  <span className="h-5 w-px bg-[#CEC7C7]" />

                  <div className="flex-1 flex items-center justify-center gap-1.5">
                    <BathIcon />
                    <span>{u.bathrooms} Bathrooms</span>
                  </div>

                  <span className="h-5 w-px bg-[#CEC7C7]" />

                  <div className="flex-1 flex items-center justify-center gap-1.5">
                    <AreaIcon />
                    <span>{u.area} m²</span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-playfair text-[20px] font-semibold text-[#8E1616] line-clamp-2 min-h-[56px]">
                      {u.title}
                    </h3>
                    <span className="font-lato font-bold text-[20px] text-[#A18E77]">
                      {u.price.toLocaleString("en-US")} EGP
                    </span>
                  </div>

                  <p className="mt-3 mb-4 text-xs text-[#847D7D] line-clamp-3 min-h-[3.6rem]">
                    {u.description}
                  </p>

                  <Link
                    to={`/units/${u.id}`}
                    className="mt-auto text-center font-lato text-xs text-[#8E1616] border border-[#8E1616] rounded py-1.5 transition hover:bg-[#8E1616] hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}