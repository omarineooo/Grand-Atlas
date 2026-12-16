import { useState } from "react";

// جاليري المشروع: صورة كبيرة + 5 صور صغيرة، والدوس على أي صورة صغيرة يعرضها فوق.
// الصورة الأولى هي صورة الكارت، والباقي صور الجاليري.
export default function ProjectGallery({ images = [], title, bigHeight = "h-[560px]" }) {
  const [active, setActive] = useState(0);

  const gallery = images.filter(Boolean);
  if (gallery.length === 0) return null;

  const mainImage = gallery[active] || gallery[0];
  const thumbs = gallery.slice(1);

  return (
    <>
      <div
        className={`${bigHeight} rounded-2xl overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)]`}
      >
        <img src={mainImage} alt={title} className="w-full h-full object-cover" />
      </div>

      {thumbs.length > 0 && (
        <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-3">
          {thumbs.map((src, i) => (
            <button
              type="button"
              key={src}
              onClick={() => setActive(i + 1)}
              aria-label={`${title} photo ${i + 2}`}
              aria-current={active === i + 1}
              className={`h-[180px] rounded-lg overflow-hidden bg-[#c9b9a6] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition ${
                thumbs.length % 2 === 1 && i === thumbs.length - 1 ? "col-span-2 md:col-span-1" : ""
              } ${
                active === i + 1
                  ? "ring-3 ring-[#8E1616] ring-offset-2"
                  : "hover:opacity-90 cursor-pointer"
              }`}
            >
              <img src={src} alt={`${title} ${i + 2}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
