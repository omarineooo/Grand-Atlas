import { ZONE_PROJECTS } from "./zoneProjects";
import { buildGallery } from "./gallerySets";

// logo: استورد لوجو المطور وحطه هنا
// images: [الصورة الكبيرة, ...5 صور صغيرة]
export const ZONE_PROJECT_EXTRAS = {
  1: {
    developer: "Emaar Misr",
    location: "New Cairo, Egypt",
    ref: "ZP1001",
    plot: 1800000, living: 650000, units: 3000, lakes: 3, playgrounds: 8, gyms: 20, schools: 50,
    logo: "", images: [],
    overview:
      "Mivida is a lakeside community in the heart of New Cairo, designed around wide boulevards, landscaped parks and a vibrant business district. Residents enjoy man-made lakes, playgrounds and top schools within walking distance, making it an ideal choice for modern families.",
  },
  2: {
    developer: "Talaat Moustafa Group",
    location: "Madinaty, New Cairo, Egypt",
    ref: "ZP1002",
    plot: 33000000, living: 9000000, units: 120000, lakes: 2, playgrounds: 25, gyms: 40, schools: 60,
    logo: "", images: [],
    overview:
      "Madinaty is a complete city with schools, hospitals, malls, clubs and green parks, all within a few minutes of home. Its well-planned neighborhoods and full services make it a great value for families who want everything in one place.",
  },
  3: {
    developer: "Palm Hills Developments",
    location: "6th of October, Egypt",
    ref: "ZP1003",
    plot: 3700000, living: 1100000, units: 8000, lakes: 2, playgrounds: 12, gyms: 15, schools: 20,
    logo: "", images: [],
    overview:
      "Badya is a green, self-contained neighborhood in 6th of October, surrounded by open parks and community facilities. Its calm environment, walkable streets and integrated services suit families looking for a quieter lifestyle outside the city center.",
  },
  4: {
    developer: "Emaar Misr",
    location: "Sidi Abdel Rahman, North Coast, Egypt",
    ref: "ZP1004",
    plot: 6100000, living: 1500000, units: 4500, lakes: 1, playgrounds: 6, gyms: 10, schools: 5,
    logo: "", images: [],
    overview:
      "Marassi is a coastal destination on the Mediterranean with white-sand beaches, a marina and a championship golf course. Every home is designed around sea views and outdoor living, offering a true seaside lifestyle all summer long.",
  },
  5: {
    developer: "Tatweer Misr",
    location: "Galala Mountain, Ain Sokhna, Egypt",
    ref: "ZP1005",
    plot: 1200000, living: 400000, units: 2000, lakes: 0, playgrounds: 4, gyms: 6, schools: 2,
    logo: "", images: [],
    overview:
      "IL Monte Galala is a mountain-top resort in Ain Sokhna with panoramic Red Sea views. Its terraced layout, private beaches and relaxed atmosphere make it an ideal weekend getaway just ninety minutes from Cairo.",
  },
};

export const DEFAULT_ZONE_EXTRAS = {
  developer: "", location: "", ref: "",
  plot: 0, living: 0, units: 0, lakes: 0, playgrounds: 0, gyms: 0, schools: 0,
  logo: "", images: [], overview: "",
};

// الصور بتتبني أوتوماتيك: صورة الكارت (الكبيرة) + 5 صور جاليري من فولدرات الوحدات.
// لو عايز صور مختلفة لمشروع، املا images بنفسك وهنستخدمها زي ما هي.
Object.entries(ZONE_PROJECT_EXTRAS).forEach(([id, entry], index) => {
  const project = ZONE_PROJECTS.find((p) => p.id === Number(id));
  if (project && (!entry.images || entry.images.length === 0)) {
    entry.images = buildGallery(project.img, index, project.zone);
  }
});
