import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { UNITS } from "../../data/units";
import { UNIT_EXTRAS, DEFAULT_EXTRAS } from "../../data/unitExtras";

// ✏️ رقم الواتساب والتليفون — بصيغة دولية
const WHATSAPP = "201288169390"; // بدون + (شكل اللينك اللي wa.me بيحتاجه)
const PHONE = "+201288169390";

export default function UnitDetails() {
  const { id } = useParams();
  const unit = UNITS.find((u) => u.id === Number(id));
  const [active, setActive] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActive(0);
  }, [id]);

  if (!unit) {
    return (
      <div className="text-center py-32 font-lato">
        <p className="text-[#847D7D] mb-6">Unit not found</p>
        <Link to="/units" className="text-[#8E1616] underline">
          Back to units
        </Link>
      </div>
    );
  }

  const extra = { ...DEFAULT_EXTRAS, ...UNIT_EXTRAS[unit.id] };
  // الصورة الأساسية هي صورة الكارت، وبعدها صور الجاليري من الفولدر
  const gallery = [unit.img, ...(extra.images || [])];
  const mainImage = gallery[active];
  const thumbs = gallery.slice(1);
  const ref = `GA${String(unit.id).padStart(4, "0")}`;
  const sold = unit.status === "Sold";

  const glance = [
    extra.plot && `Plot size ca.: ${extra.plot} m²`,
    `Living area ca.: ${extra.living ?? unit.area} m²`,
    `Bedrooms: ${unit.bedrooms}`,
    `Bathrooms: ${unit.bathrooms}`,
    `Living rooms: ${extra.livingRooms}`,
    `WC: ${extra.wc}`,
    `External parking: ${extra.parking}`,
  ].filter(Boolean);

  const waText = encodeURIComponent(
    `Hello, I'm interested in "${unit.title}" (ref. ${ref}).`
  );

  return (
    <section className="w-full px-9.25 pt-6 pb-24">
      {/* ===== الصورة الكبيرة ===== */}
      <div className="h-140.5 rounded-2xl overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
        {mainImage && (
          <img src={mainImage} alt={unit.title} className="w-full h-full object-cover" />
        )}
      </div>

      {/* ===== الصور الصغيرة (5) — دوس على أي صورة تظهرها فوق ===== */}
      {thumbs.length > 0 && (
        <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-3">
          {thumbs.map((src, i) => (
            <button
              type="button"
              key={src}
              onClick={() => setActive(i + 1)}
              aria-label={`${unit.title} photo ${i + 2}`}
              aria-current={active === i + 1}
              className={`h-[180px] rounded-lg overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition ${
                thumbs.length % 2 === 1 && i === thumbs.length - 1 ? "col-span-2 md:col-span-1" : ""
              } ${
                active === i + 1
                  ? "ring-3 ring-[#8E1616] ring-offset-2"
                  : "hover:opacity-90 cursor-pointer"
              }`}
            >
              <img src={src} alt={`${unit.title} ${i + 2}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* ===== العنوان والسعر ===== */}
      <div className="mt-14 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-lato text-[40px] font-bold text-[#8E1616] leading-tight">
            {unit.title}
          </h1>
          <p className="mt-2 flex items-center gap-2 font-lato text-lg text-[#847D7D]">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {unit.project}, {unit.zone} — ref. {ref}
          </p>
        </div>

        <p className="font-lato font-bold text-[40px] text-[#A18E77] whitespace-nowrap">
          {unit.price.toLocaleString()} EGP
        </p>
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
            {extra.overview || unit.description}
          </p>

          <div className="mt-12 flex flex-wrap gap-5">
            <a
              href={sold ? undefined : `https://wa.me/${WHATSAPP}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              aria-disabled={sold}
              className={`flex-1 min-w-52 h-14 flex items-center justify-center rounded-md bg-[#009900] font-lato font-semibold text-white transition hover:opacity-90 ${
                sold ? "opacity-40 pointer-events-none" : ""
              }`}
            >
              {sold ? "Sold Out" : "Contact via WhatsApp"}
            </a>

            <a
              href={`tel:${PHONE}`}
              className="flex-1 min-w-52 h-14 flex items-center justify-center rounded-md border border-[#8E1616] font-lato font-semibold text-[#8E1616] transition hover:bg-[#8E1616] hover:text-white"
            >
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}